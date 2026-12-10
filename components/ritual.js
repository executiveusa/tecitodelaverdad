'use client';
import {useEffect, useMemo, useRef, useState} from 'react';
import {teas} from '../lib/tea-library';
import {truthForTea, knownTea, ritualSource} from '../lib/guest-ritual.js';
import {storyForTea} from '../lib/tea-story.js';
import {prepareReview, REVIEW_LIMITS} from '../lib/reviews.js';
import {REWARD} from '../lib/reward.js';
import {getSupabase} from '../lib/supabase';
import {WaitlistForm} from './business-forms';
import './prive.css';
import './ritual.css';

// The QR ritual: scan -> tea -> short story -> tear the tag for the truth ->
// optional review (saved as pending, shown only after the owner approves it and
// only if the guest said yes to publishing) -> optional photo (still local only)
// -> the same reward for everyone who finishes.

const STEPS = 6;
const HOLD_MS = 1200;

const words = {
  es: {
    welcome: 'Este momento es tuyo.', choose: '¿Qué té estás disfrutando?', next: 'Continuar', back: 'Atrás', skip: 'Omitir',
    ingredients: 'Ingredientes (información del proveedor en inglés)', allergen: 'Alérgenos declarados',
    unknown: 'Consulta la ficha del proveedor antes de consumir.', source: 'Ficha de Tiesta',
    storyNext: 'Siguiente', storyDone: 'Ir a tu verdad',
    truth: 'Tu verdad', tearHint: 'Mantén presionado para rasgar la etiqueta.', tear: 'Rasgar la etiqueta',
    tearKey: 'O presiona Enter para abrirla.',
    rate: '¿Qué te pareció?', rating: 'Estrellas', feedback: 'Cuéntanos qué te gustó o qué cambiarías.',
    name: 'Tu nombre (opcional, como quieres que aparezca)', city: 'Ciudad (opcional)',
    publish: 'Sí, Tecito puede mostrar mi opinión en su sitio con este nombre y ciudad.',
    reviewNote: 'Tu opinión se guarda para que la Casa la lea. Solo aparece en el sitio si marcas la casilla y después de que la revisemos. No pedimos tu correo aquí.',
    send: 'Enviar mi opinión', sending: 'Enviando…', sent: 'Gracias. Tu opinión llegó a la Casa.',
    needStars: 'Elige de una a cinco estrellas para enviar.', failed: 'No pudimos guardar tu opinión. Puedes intentarlo de nuevo u omitir este paso.',
    media: 'Comparte tu momento', file: 'Foto o video (solo selección local)',
    mediaNote: 'Por ahora tus archivos no se envían ni se guardan. La autorización tampoco se registra.',
    consent: 'Quiero autorizar el uso de mi contenido para futuras publicaciones.',
    finish: 'Gracias por compartir este momento.', join: 'Círculo privado', explore: 'Explorar la casa', reviews: 'Leer opiniones'
  },
  en: {
    welcome: 'This moment is yours.', choose: 'Which tea are you enjoying?', next: 'Continue', back: 'Back', skip: 'Skip',
    ingredients: 'Ingredients (supplier information)', allergen: 'Declared allergens',
    unknown: 'Check the supplier specification before consuming.', source: 'Tiesta source',
    storyNext: 'Next', storyDone: 'Go to your truth',
    truth: 'Your truth', tearHint: 'Press and hold to tear the tag.', tear: 'Tear the tag',
    tearKey: 'Or press Enter to open it.',
    rate: 'How was your tea?', rating: 'Stars', feedback: 'Tell us what you liked or would change.',
    name: 'Your name (optional, as you want it shown)', city: 'City (optional)',
    publish: 'Yes, Tecito may show my review on its site with this name and city.',
    reviewNote: 'Your review is saved for the House to read. It appears on the site only if you tick the box and after we review it. We do not ask for your email here.',
    send: 'Send my review', sending: 'Sending…', sent: 'Thank you. Your review reached the House.',
    needStars: 'Choose one to five stars to send.', failed: 'We could not save your review. You can try again or skip this step.',
    media: 'Share your moment', file: 'Photo or video (local selection only)',
    mediaNote: 'For now your files are not sent or saved. Permission is not recorded either.',
    consent: 'I would like to authorize use of my content for future publications.',
    finish: 'Thank you for sharing this moment.', join: 'Private circle', explore: 'Explore the house', reviews: 'Read reviews'
  }
};

function TearTag({truth, lang, revealed, onReveal}) {
  const t = words[lang];
  const [progress, setProgress] = useState(revealed ? 1 : 0);
  const frame = useRef(0);
  const start = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  useEffect(() => { if (revealed) setProgress(1); }, [revealed]);

  function tick(now) {
    const p = Math.min(1, (now - start.current) / HOLD_MS);
    setProgress(p);
    if (p >= 1) { onReveal(); return; }
    frame.current = requestAnimationFrame(tick);
  }
  function press(e) {
    if (revealed) return;
    e.preventDefault();
    start.current = performance.now();
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(tick);
  }
  function release() {
    if (revealed) return;
    cancelAnimationFrame(frame.current);
    setProgress(0);
  }

  return (
    <div className={'tear' + (revealed ? ' is-open' : '')} style={{'--tear': progress}}>
      <div className="tear__card">
        <div className="tear__inside" aria-live="polite">
          {revealed && <><p className="ritual-truth">{truth[lang]}</p><p className="tear__meta">TECITO · {t.truth.toUpperCase()} {truth.number}</p></>}
        </div>
        <div className="tear__stub" aria-hidden="true"><span className="tear__hole" /><span>TECITO</span></div>
        <div className="tear__cover" aria-hidden="true"><span>{lang === 'en' ? 'Your truth is inside' : 'Tu verdad está adentro'}</span></div>
      </div>
      {!revealed && <>
        <button
          type="button"
          className="cta tear__button"
          onPointerDown={press}
          onPointerUp={release}
          onPointerLeave={release}
          onPointerCancel={release}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onReveal(); } }}
        >
          {t.tear} <span className="tear__meter" aria-hidden="true"><i /></span>
        </button>
        <p className="ritual-note">{t.tearHint} {t.tearKey}</p>
      </>}
    </div>
  );
}

export default function Ritual({initialTea, from}) {
  const supabase = useMemo(() => getSupabase(), []);
  const [lang, setLang] = useState('es');
  const [step, setStep] = useState(0);
  const [slug, setSlug] = useState(knownTea(initialTea) || teas[0].slug);
  const [card, setCard] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [publish, setPublish] = useState(false);
  const [review, setReview] = useState('idle'); // idle | sending | sent | failed | needStars
  const [file, setFile] = useState(null);
  const [consent, setConsent] = useState(false);

  const t = words[lang];
  const tea = teas.find((x) => x.slug === slug) || teas[0];
  const truth = truthForTea(tea.slug);
  const story = storyForTea(tea, lang);
  const source = ritualSource(initialTea, from);
  // Waitlist keeps PR 14's attribution: the tea in hand, plus the box entry point.
  const circleSource = (from === 'caja' ? 'qr:caja:' : 'qr:') + tea.slug;

  function pickTea(next) {
    setSlug(next); setCard(0); setReveal(false); setRating(0); setFeedback('');
    setName(''); setCity(''); setPublish(false); setReview('idle'); setFile(null); setConsent(false);
  }

  async function sendReview(e) {
    e.preventDefault();
    const prepared = prepareReview({tea: tea.slug, rating, body: feedback, name, city, locale: lang, publish, source});
    if (!prepared.ok) { setReview('needStars'); return; }
    setReview('sending');
    try {
      const {error} = await supabase.rpc('tecito_submit_review', prepared.value);
      setReview(error ? 'failed' : 'sent');
    } catch {
      setReview('failed');
    }
  }

  const status = {sending: t.sending, sent: t.sent, failed: t.failed, needStars: t.needStars}[review] || '';

  return (
    <main className="ritual" lang={lang}>
      <div className="ritual-shell">
        <nav>
          <a href="/" aria-label="Tecito"><img src="/brand/monogram.svg" alt="" style={{width: 48, height: 48, background: 'transparent'}} /></a>
          <span className="ritual-progress">{step + 1} / {STEPS}</span>
          <button onClick={() => setLang(lang === 'es' ? 'en' : 'es')}>{lang === 'es' ? 'EN' : 'ES'}</button>
        </nav>
        <section className="ritual-card" aria-live="polite">
          {step === 0 && <>
            <p className="kicker">TECITO DE LA VERDAD</p>
            <h1>{t.welcome}</h1>
            <label>{t.choose}
              <select value={slug} onChange={(e) => pickTea(e.target.value)}>
                {teas.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
              </select>
            </label>
            <img src={tea.image} alt={tea.name} />
            <h2>{tea.name}</h2>
            <p>{tea[lang]} · {tea.temp}°C · {tea.minutes} min</p>
            <details>
              <summary>{t.ingredients}</summary>
              <p>{tea.ingredients}</p>
              <p>{tea.allergens ? t.allergen + ': ' + tea.allergens : t.unknown}</p>
              <a href={tea.source}>{t.source}</a>
            </details>
          </>}

          {step === 1 && story[card] && <div className="story" key={card}>
            <div className="story__dots" aria-hidden="true">{story.map((_, i) => <i key={i} className={i === card ? 'on' : ''} />)}</div>
            <p className="kicker">{story[card].kicker}</p>
            <h1>{story[card].title}</h1>
            <p>{story[card].text}</p>
            {story[card].note && <p className="ritual-note">{story[card].note}</p>}
            {card < story.length - 1
              ? <button className="cta" onClick={() => setCard((c) => c + 1)}>{t.storyNext} →</button>
              : <button className="cta" onClick={() => setStep(2)}>{t.storyDone} →</button>}
          </div>}

          {step === 2 && <>
            <p className="kicker">{t.truth} · {truth.number}</p>
            <h1>{t.truth}</h1>
            <TearTag truth={truth} lang={lang} revealed={reveal} onReveal={() => setReveal(true)} />
          </>}

          {step === 3 && <form onSubmit={sendReview}>
            <h1>{t.rate}</h1>
            <p className="ritual-note">{t.reviewNote}</p>
            <div className="ritual-stars" role="group" aria-label={t.rating}>
              {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} aria-label={n + ' ' + t.rating} aria-pressed={rating === n} disabled={review === 'sent'} onClick={() => setRating(n)}>{n <= rating ? '★' : '☆'}</button>)}
            </div>
            <label>{t.feedback}<textarea value={feedback} maxLength={REVIEW_LIMITS.body} disabled={review === 'sent'} onChange={(e) => setFeedback(e.target.value)} /></label>
            <label>{t.name}<input className="ritual-input" value={name} maxLength={REVIEW_LIMITS.name} autoComplete="given-name" disabled={review === 'sent'} onChange={(e) => setName(e.target.value)} /></label>
            <label>{t.city}<input className="ritual-input" value={city} maxLength={REVIEW_LIMITS.city} disabled={review === 'sent'} onChange={(e) => setCity(e.target.value)} /></label>
            <label className="ritual-check"><input type="checkbox" checked={publish} disabled={review === 'sent'} onChange={(e) => setPublish(e.target.checked)} /> {t.publish}</label>
            {review !== 'sent' && <button className="cta" type="submit" disabled={review === 'sending'}>{review === 'sending' ? t.sending : t.send}</button>}
            <p className="form-note" role="status">{status}</p>
          </form>}

          {step === 4 && <>
            <h1>{t.media}</h1>
            <p className="ritual-note">{t.mediaNote}</p>
            <label>{t.file}<input type="file" accept="image/*,video/*" onChange={(e) => { setFile(e.target.files?.[0] || null); setConsent(false); }} /></label>
            {file && <><p>{file.name}</p><label><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> {t.consent}</label></>}
          </>}

          {step === 5 && <>
            <h1>{t.finish}</h1>
            <div className="seal">
              <span className="seal__mark" aria-hidden="true">T</span>
              <div><h2>{REWARD[lang].title}</h2><p>{REWARD[lang].body}</p></div>
            </div>
            <h2>{t.join}</h2>
            <WaitlistForm lang={lang} source={circleSource} />
            <a className="cta" href="/opiniones">{t.reviews} →</a>
            <a className="cta" href="/">{t.explore} →</a>
          </>}

          <div className="ritual-actions">
            {step > 0 && <button className="cta" onClick={() => setStep((s) => s - 1)}>{t.back}</button>}
            {step !== 1 && step < STEPS - 1 && (
              <button className="cta" disabled={step === 2 && !reveal} onClick={() => setStep((s) => s + 1)}>
                {(step === 3 && review !== 'sent') || step === 4 ? t.skip + ' / ' + t.next : t.next} →
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
