-- Tecito QR ritual: guest reviews with owner moderation.
-- NOT APPLIED. Review, then apply to the shared botanic-creations project only
-- with the owner's yes (docs/LAUNCH-GAUNTLET.md: no shared migration without
-- review, isolation and rollback). Rollback is at the end of this file.
--
-- Rules this enforces:
-- - Every review starts as 'pending'. Nothing is public until a member approves it.
-- - The public can only read reviews that are 'approved' AND whose writer ticked
--   publish consent. Consent is stored separately from the review itself.
-- - No email is stored with a review. Rewards are not tied to reviews.
-- - Same isolation as the rest of Tecito: tecito schema closed to anon/authenticated,
--   access only through narrow SECURITY DEFINER RPCs.

create table if not exists tecito.reviews (
  id uuid primary key default gen_random_uuid(),
  tea_slug text not null check (tea_slug ~ '^[a-z0-9-]{2,60}$'),
  rating smallint not null check (rating between 1 and 5),
  body text check (body is null or char_length(body) <= 1000),
  display_name text check (display_name is null or char_length(display_name) <= 40),
  city text check (city is null or char_length(city) <= 60),
  locale text not null default 'es' check (locale in ('es','en')),
  publish_consent boolean not null default false,
  consent_at timestamptz,
  source text not null default 'qr' check (char_length(source) <= 80),
  status text not null default 'pending' check (status in ('pending','approved','rejected','hidden')),
  moderated_by uuid,
  moderated_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists reviews_status_created_idx on tecito.reviews (status, created_at desc);
alter table tecito.reviews enable row level security;
revoke all on tecito.reviews from anon, authenticated;

-- Public: submit a review. Returns the new id. Always lands as 'pending'.
create or replace function public.tecito_submit_review(
  p_tea text, p_rating int, p_body text default null, p_name text default null,
  p_city text default null, p_locale text default 'es', p_publish boolean default false,
  p_source text default 'qr'
) returns uuid
language plpgsql security definer set search_path to 'public','tecito'
as $function$
declare v_id uuid; v_body text; v_name text; v_city text;
begin
  perform tecito.check_public_rate_limit('review', 5, interval '10 minutes');
  if p_tea is null or p_tea !~ '^[a-z0-9-]{2,60}$' then raise exception 'invalid tea'; end if;
  if p_rating is null or p_rating < 1 or p_rating > 5 then raise exception 'invalid rating'; end if;
  v_body := nullif(left(regexp_replace(trim(coalesce(p_body,'')), '\s+', ' ', 'g'), 1000), '');
  v_name := nullif(left(regexp_replace(trim(coalesce(p_name,'')), '\s+', ' ', 'g'), 40), '');
  v_city := nullif(left(regexp_replace(trim(coalesce(p_city,'')), '\s+', ' ', 'g'), 60), '');
  insert into tecito.reviews(tea_slug, rating, body, display_name, city, locale, publish_consent, consent_at, source)
  values (p_tea, p_rating, v_body, v_name, v_city,
          case when p_locale='en' then 'en' else 'es' end,
          coalesce(p_publish,false), case when p_publish then now() end,
          left(coalesce(nullif(trim(p_source),''),'qr'),80))
  returning id into v_id;
  return v_id;
end;
$function$;

-- Public: approved, consented reviews only. No ids of moderators, no source.
create or replace function public.tecito_public_reviews(p_tea text default null, p_limit int default 60)
returns table(tea_slug text, rating smallint, body text, display_name text, city text, locale text, created_at timestamptz)
language sql stable security definer set search_path to 'public','tecito'
as $function$
  select r.tea_slug, r.rating, r.body, r.display_name, r.city, r.locale, r.created_at
  from tecito.reviews r
  where r.status = 'approved' and r.publish_consent = true
    and (p_tea is null or r.tea_slug = p_tea)
  order by r.created_at desc
  limit least(greatest(coalesce(p_limit,60),1),200);
$function$;

-- Members: moderation queue.
create or replace function public.tecito_admin_reviews(p_status text default null, p_limit int default 100)
returns setof tecito.reviews
language plpgsql stable security definer set search_path to 'public','tecito'
as $function$
begin
  if not public.tecito_is_member(array['owner','admin','agent','viewer']) then raise exception 'forbidden'; end if;
  return query select * from tecito.reviews r
    where p_status is null or r.status = p_status
    order by (r.status='pending') desc, r.created_at desc
    limit least(greatest(coalesce(p_limit,100),1),500);
end;
$function$;

-- Owners/admins decide what is public. Agents may not approve.
create or replace function public.tecito_moderate_review(p_id uuid, p_status text)
returns boolean
language plpgsql security definer set search_path to 'public','tecito'
as $function$
begin
  if not public.tecito_is_member(array['owner','admin']) then raise exception 'forbidden'; end if;
  if p_status not in ('pending','approved','rejected','hidden') then raise exception 'invalid status'; end if;
  update tecito.reviews set status=p_status, moderated_by=auth.uid(), moderated_at=now() where id=p_id;
  if found then
    insert into tecito.audit_log(actor_user_id, actor_role, action, resource, resource_id, payload)
    values (auth.uid(), 'member', 'review_'||p_status, 'review', p_id::text, jsonb_build_object('status', p_status));
  end if;
  return found;
end;
$function$;

revoke all on function public.tecito_submit_review(text,int,text,text,text,text,boolean,text) from public;
revoke all on function public.tecito_public_reviews(text,int) from public;
revoke all on function public.tecito_admin_reviews(text,int) from public;
revoke all on function public.tecito_moderate_review(uuid,text) from public;
grant execute on function public.tecito_submit_review(text,int,text,text,text,text,boolean,text) to anon, authenticated;
grant execute on function public.tecito_public_reviews(text,int) to anon, authenticated;
grant execute on function public.tecito_admin_reviews(text,int) to authenticated;
grant execute on function public.tecito_moderate_review(uuid,text) to authenticated;

-- ROLLBACK (run by hand if needed):
-- drop function if exists public.tecito_moderate_review(uuid,text);
-- drop function if exists public.tecito_admin_reviews(text,int);
-- drop function if exists public.tecito_public_reviews(text,int);
-- drop function if exists public.tecito_submit_review(text,int,text,text,text,text,boolean,text);
-- drop table if exists tecito.reviews;
