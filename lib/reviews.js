// Guest reviews from the QR ritual. Pure helpers, shared by the client and the tests.
// The database (supabase/migrations/20261210140000_tecito_reviews.sql) re-checks
// every rule; these only stop a guest from sending something that will bounce.

import {knownTea} from './guest-ritual.js';

export const REVIEW_LIMITS = {body: 1000, name: 40, city: 60};

function clean(value, max) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/\s+/g, ' ').trim().slice(0, max);
}

// Returns {ok:true, value} with the exact RPC arguments, or {ok:false, error}.
export function prepareReview({tea, rating, body, name, city, locale, publish, source} = {}) {
  const slug = knownTea(tea);
  if (!slug) return {ok: false, error: 'tea'};
  const stars = Number(rating);
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) return {ok: false, error: 'rating'};
  return {
    ok: true,
    value: {
      p_tea: slug,
      p_rating: stars,
      p_body: clean(body, REVIEW_LIMITS.body) || null,
      p_name: clean(name, REVIEW_LIMITS.name) || null,
      p_city: clean(city, REVIEW_LIMITS.city) || null,
      p_locale: locale === 'en' ? 'en' : 'es',
      p_publish: publish === true,
      p_source: clean(source || 'qr', 80) || 'qr'
    }
  };
}

// What the public page shows for one review. Never shows anything that was not
// typed by the guest; a missing name reads as a generic guest.
export function reviewByline(review, lang = 'es') {
  const who = clean(review?.display_name, REVIEW_LIMITS.name) || (lang === 'en' ? 'A guest' : 'Un invitado');
  const where = clean(review?.city, REVIEW_LIMITS.city);
  return where ? `${who} · ${where}` : who;
}
