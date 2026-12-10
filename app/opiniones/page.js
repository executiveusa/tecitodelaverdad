import {createClient} from '@supabase/supabase-js';
import {supabaseUrl, supabasePublishableKey} from '../../lib/supabase';
import {teas} from '../../lib/tea-library';
import {reviewByline} from '../../lib/reviews.js';
import '../../components/prive.css';
import '../../components/ritual.css';

// Public reviews. Only reviews the owner approved in the Control Room AND whose
// writer ticked "you may show this" come back from tecito_public_reviews.
// Re-read at most every five minutes.
export const revalidate = 300;
export const metadata = {
  title: 'Opiniones · Tecito de La Verdad',
  description: 'Lo que dicen quienes abrieron una caja de Tecito y rasgaron su etiqueta.'
};

async function loadReviews() {
  try {
    const client = createClient(supabaseUrl, supabasePublishableKey, {auth: {persistSession: false, autoRefreshToken: false}});
    const {data, error} = await client.rpc('tecito_public_reviews', {p_tea: null, p_limit: 60});
    if (error || !Array.isArray(data)) return [];
    return data;
  } catch {
    return [];
  }
}

const teaName = (slug) => teas.find((t) => t.slug === slug)?.name || slug;

export default async function Page() {
  const reviews = await loadReviews();
  return (
    <main className="ritual">
      <div className="ritual-shell reviews-shell">
        <nav>
          <a href="/" aria-label="Tecito"><img src="/brand/monogram.svg" alt="" style={{width: 48, height: 48, background: 'transparent'}} /></a>
          <a className="cta" href="/r/caja">Escanea tu caja · Scan your box →</a>
        </nav>
        <p className="kicker">TECITO DE LA VERDAD · OPINIONES</p>
        <h1>Lo que dice la mesa.</h1>
        <p className="ritual-note">Opiniones reales de quienes escanearon su caja. Las mostramos con su permiso, después de revisarlas. <span lang="en">Real reviews from people who scanned their box, shown with their permission.</span></p>
        {reviews.length === 0 && <p className="review-empty">Todavía no hay opiniones publicadas. La primera puede ser la tuya. <span lang="en">No reviews yet.</span></p>}
        <ul className="review-list">
          {reviews.map((r, i) => (
            <li key={i} className="review" lang={r.locale}>
              <p className="review__stars" aria-label={`${r.rating} de 5 estrellas`}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</p>
              {r.body && <blockquote>{r.body}</blockquote>}
              <p className="review__by">{reviewByline(r, r.locale)} · {teaName(r.tea_slug)} · <time dateTime={r.created_at}>{new Date(r.created_at).toLocaleDateString(r.locale === 'en' ? 'en-US' : 'es-MX', {year: 'numeric', month: 'long'})}</time></p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
