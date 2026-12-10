'use client';

import { useEffect, useRef, useState } from 'react';
import Flipbook from './flipbook';
import LayeredScene from './layered-scene';
import TruthTag from './truth-tag';
import { InquiryForm, WaitlistForm } from './business-forms';
import { useScrollCraft } from './scroll-runtime';
import { scenes } from '../lib/scenes';
import './experience.css';

// Chaptered editorial (design/runs/2026-12-09-tecito-home/scroll/02_score/score.md).
// No fixed bar: a folio in the margin names the chapter. Hard cuts between
// chapter grounds. Media sits in its own column with a caption.

const copy = {
  es: {
    cta: 'Entrar a la lista',
    lang: 'English',
    langCode: 'EN',
    chapters: { portada: 'Portada', pausa: 'La pausa', regla: 'Nada es permanente', verdad: 'La verdad', edicion: 'Edición 01', libro: 'El libro', encargo: 'Por encargo', colofon: 'Colofón' },
    title: { kicker: 'Casa de ediciones · Ciudad de México', tee: 'La T del té, de Tecito y de truth.', a: 'Encuentra', b: 'tu verdad.', note: 'Tés de edición limitada. Una temporada, una historia y una verdad que no se repite.', date: 'Edición 01 · abre el 1 de enero de 2027', tag: 'La verdad', render: 'Render del empaque de la Edición 01: caja crema con la T calada, una taza de té y las etiquetas de la verdad.' },
    pausa: { h: 'El té es la pausa.', p: ['Una terraza al final de la tarde. Dos tazas. La ciudad todavía hace ruido abajo.', 'Tecito nace en la Ciudad de México para ese momento en que bajas el ruido y escuchas.'] },
    regla: { h: 'No vendemos un catálogo infinito.', p: 'Creamos ediciones finitas. El té es la pausa. La etiqueta es el mensaje. La edición es la memoria.', cycle: ['Aparece una vez.', 'Vive una temporada.', 'Después se retira.'], housesLabel: 'Las cuatro temporadas de la Ciudad de México', housesNote: 'Cuatro casas, una por cada temporada de la ciudad. Cada edición nace en una.', houses: [['Posada', 'Diciembre a febrero', 'Noches frías y secas. Ponche, posadas y rosca de Reyes.'], ['Jacaranda', 'Marzo a mayo', 'Días secos y cálidos. Las jacarandas pintan de morado la ciudad.'], ['Aguacero', 'Junio a septiembre', 'La lluvia de cada tarde sobre la ciudad.'], ['Ofrenda', 'Octubre y noviembre', 'Cempasúchil, Día de Muertos y el final de las lluvias.']] },
    verdad: { h: 'La etiqueta no adorna la taza.', h2: 'Termina el ritual.', next: 'Otra verdad' },
    edicion: { label: 'Edición 01', name: 'Cosecha', origin: 'Curada en CDMX', date: '1 de enero de 2027', house: 'Temporada Posada', steps: ['El estuche: una T calada en papel crema.', 'Dentro, un cajón color copal guarda la verdad.', 'Al abrirlo, la verdad se lee completa.'], drawing: 'Renders del empaque en diseño, no fotos del producto. Las fotos llegan antes del lanzamiento.', drawer: 'Caja de la Edición 01: el cajón color copal sale del estuche crema y muestra la verdad.', h: 'Abre el 1 de enero de 2027.', p: 'Cosecha es nuestra primera edición: cálida, especiada y deliberadamente finita, para las noches frías de Posada. Cada empaque llevará una serie bilingüe de verdades creada solo para ella. Cuando termina la temporada, se retira.' },
    encargo: { h: 'No pongas tu logo en una caja. Crea una edición que la gente quiera conservar.', rows: [['Hoteles', 'Una edición exclusiva para la llegada, el descanso o el ritual de habitación.'], ['Marcas y equipos', 'Regalos con historia, temporada y una identidad propia.'], ['Fundaciones', 'Una edición de recaudación con una contribución definida e impacto trazable.']], note: 'Cada encargo combina selección de té, narrativa, empaque y una serie de verdades. La formulación personalizada depende de la capacidad confirmada del proveedor; no prometemos lo que no esté verificado.' },
    colofon: { label: 'Colofón', h: 'Recibe la verdad antes que nadie.', p: 'Tecito de La Verdad es una casa de ediciones de té de la Ciudad de México. La primera edición se anuncia primero a quien está en la lista.', small: 'Hecho con verdad en la Ciudad de México. © 2026' }
  },
  en: {
    cta: 'Join the list',
    lang: 'Español',
    langCode: 'ES',
    chapters: { portada: 'Title', pausa: 'The pause', regla: 'Nothing is permanent', verdad: 'The truth', edicion: 'Edition 01', libro: 'The book', encargo: 'Commissions', colofon: 'Colophon' },
    title: { kicker: 'House of editions · Mexico City', tee: 'The T of tea, of Tecito and of truth.', a: 'Find', b: 'your truth.', note: 'Limited-edition teas. One season, one story, and one truth that does not repeat.', date: 'Edition 01 · opens January 1, 2027', tag: 'The truth', render: 'Render of the Edition 01 packaging: a cream box with the T cut out, a cup of tea and the truth tags.' },
    pausa: { h: 'Tea is the pause.', p: ['A rooftop at the end of the afternoon. Two cups. The city is still loud below.', 'Tecito was born in Mexico City for the moment you lower the noise and listen.'] },
    regla: { h: 'We do not sell an endless catalog.', p: 'We make finite editions. Tea is the pause. The tag is the message. The edition is the memory.', cycle: ['It appears once.', 'It lives one season.', 'Then it retires.'], housesLabel: 'The four seasons of Mexico City', housesNote: 'Four houses, one for each season of the city. Every edition is born in one.', houses: [['Posada', 'December to February', 'Cold, dry nights. Ponche, posadas and the Rosca de Reyes.'], ['Jacaranda', 'March to May', 'Dry, warm days. The jacarandas turn the city violet.'], ['Aguacero', 'June to September', 'The rain that falls on the city every afternoon.'], ['Ofrenda', 'October and November', 'Cempasúchil, Día de Muertos and the end of the rains.']] },
    verdad: { h: 'The tag does not decorate the cup.', h2: 'It completes the ritual.', next: 'Another truth' },
    edicion: { label: 'Edition 01', name: 'Cosecha', origin: 'Curated in CDMX', date: 'January 1, 2027', house: 'Posada season', steps: ['The sleeve: a T cut into cream paper.', 'Inside, a copal drawer holds the truth.', 'Pull it open and the whole truth reads.'], drawing: 'Packaging renders in design, not product photos. Photos arrive before launch.', drawer: 'The Edition 01 box: the copal drawer slides out of the cream sleeve and shows the truth.', h: 'It opens on January 1, 2027.', p: 'Cosecha is our first edition: warm, spiced and deliberately finite, for the cold Posada nights. Every package will carry a bilingual series of truths written only for it. When its season ends, it retires.' },
    encargo: { h: 'Do not put your logo on a box. Create an edition people want to keep.', rows: [['Hotels', 'An exclusive edition for arrival, rest, or the in-room ritual.'], ['Brands and teams', 'Gifts with a story, a season, and an identity of their own.'], ['Nonprofits', 'A fundraising edition with a defined contribution and traceable impact.']], note: 'Every commission combines tea curation, narrative, packaging and a truth series. Custom formulation depends on confirmed supplier capability; we do not promise what has not been verified.' },
    colofon: { label: 'Colophon', h: 'Receive the truth before anyone else.', p: 'Tecito de La Verdad is a house of tea editions from Mexico City. The first edition is announced first to the people on the list.', small: 'Made with truth in Mexico City. © 2026' }
  }
};

const truths = [
  { es: 'La verdad no siempre grita. A veces espera a que estés en silencio.', en: 'Truth does not always shout. Sometimes it waits for you to become quiet.' },
  { es: 'Lo que cuidas en privado también define quién eres.', en: 'What you protect in private also defines who you are.' },
  { es: 'No todo lo que termina estaba destinado a fracasar.', en: 'Not everything that ends was meant to fail.' },
  { es: 'Tu paz también es una forma de poder.', en: 'Your peace is also a form of power.' },
  { es: 'Hay respuestas que llegan cuando dejas de perseguirlas.', en: 'Some answers arrive when you stop chasing them.' }
];

const ORDER = ['portada', 'pausa', 'regla', 'verdad', 'edicion', 'libro', 'encargo', 'colofon'];
// Ground per chapter: hard cuts, never a gradient between them.
const GROUND = { portada: 'paper', pausa: 'dark', regla: 'paper', verdad: 'dark', edicion: 'nopal', libro: 'paper', encargo: 'dark', colofon: 'copal' };

export default function Experience() {
  const root = useRef(null);
  const [lang, setLang] = useState('es');
  const [chapter, setChapter] = useState('portada');
  const [truthIndex, setTruthIndex] = useState(0);
  const [peakSpan, setPeakSpan] = useState('2.6');
  const [heroSpan, setHeroSpan] = useState('1.7');
  const [boxSpan, setBoxSpan] = useState('2.2');
  const t = copy[lang];

  useScrollCraft(root, lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Reduced motion: no extra pinned scroll for the tag (hero-depth.md).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setPeakSpan('1'); setHeroSpan('1'); setBoxSpan('1'); }
  }, []);

  // Folio: which chapter holds the middle of the viewport.
  useEffect(() => {
    const els = root.current ? root.current.querySelectorAll('[data-chapter]') : [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setChapter(e.target.getAttribute('data-chapter')); });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const truth = truths[truthIndex];
  const number = String(truthIndex + 1).padStart(3, '0');

  return (
    <div className="tecito" ref={root} data-ground={GROUND[chapter]}>
      <link rel="stylesheet" href="/scrollcraft/scrollcraft.css" precedence="low" />

      <aside className="folio" aria-label={lang === 'en' ? 'House folio' : 'Folio de la casa'}>
        <a className="folio__mark" href="#portada">TECITO <span>DE LA VERDAD</span></a>
        <span className="folio__chapter" aria-live="off">{t.chapters[chapter]}</span>
        <span className="folio__side">
          <a href="#colofon">{t.cta}</a>
          <button type="button" className="folio__lang" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} aria-label={t.lang}>{t.langCode}</button>
        </span>
      </aside>

      <main>
        {/* Title page: the T of Truth. Scroll shrinks it onto the Edición 01 box. */}
        <section id="portada" data-chapter="portada" className="ch ch--paper crest" data-sc-act="pin" data-sc-span={heroSpan}>
          <div data-sc-stage className="crest__stage">
            <div className="crest__text">
              <p className="crest__kicker">{t.title.kicker}</p>
              <p className="crest__tee">{t.title.tee}</p>
              <h1 className="crest__h">{t.title.a} <em>{t.title.b}</em></h1>
              <p className="crest__note">{t.title.note}</p>
              <p className="crest__date">{t.title.date}</p>
            </div>
            <div className="crest__mark">
              <div className="crest__T" aria-hidden="true">
                <span className="crest__glyph">T</span>
                <span className="crest__string" />
                <span className="crest__tag">{t.title.tag}</span>
              </div>
              <picture className="crest__render">
                <source media="(max-width: 860px)" srcSet="/scenes/box/ventana-hero-phone.webp" />
                <img src="/scenes/box/ventana-hero-desktop.webp" alt={t.title.render} />
              </picture>
            </div>
          </div>
        </section>

        {/* I. La pausa: the layered scene in its own column. */}
        <section id="pausa" data-chapter="pausa" className="ch ch--dark spread" data-sc-act="flow">
          <div className="spread__text" data-sc-in data-sc-stagger="80">
            <h2 className="ch__h">{t.pausa.h}</h2>
            {t.pausa.p.map((line) => <p key={line} className="ch__p">{line}</p>)}
          </div>
          <div className="spread__media">
            <LayeredScene scene={scenes.pausa} lang={lang} />
          </div>
        </section>

        {/* II. Nada es permanente: each season revealed as a change of state. */}
        <section id="regla" data-chapter="regla" className="ch ch--paper rule" data-sc-act="flow">
          <div className="rule__head">
            <h2 className="ch__h" data-sc-in>{t.regla.h}</h2>
            <p className="ch__p" data-sc-in>{t.regla.p}</p>
          </div>
          <ol className="rule__cycle">
            {t.regla.cycle.map((line, i) => (
              <li key={line} data-sc-reveal="up" data-sc-reveal-at={`${0.12 + i * 0.08} ${0.32 + i * 0.08}`}>{line}</li>
            ))}
          </ol>
          <p className="rule__houses-note" data-sc-in>{t.regla.housesNote}</p>
          <div className="rule__houses" aria-label={t.regla.housesLabel}>
            {t.regla.houses.map(([name, season, note], i) => (
              <div key={name} className="house" data-sc-reveal="left" data-sc-reveal-at={`${0.3 + i * 0.06} ${0.5 + i * 0.06}`}>
                <strong>{name}</strong><span>{season}</span><p>{note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* III. La verdad: the peak. The page holds; the tag tears. */}
        <section id="verdad" data-chapter="verdad" className="ch ch--dark peak" data-sc-act="pin" data-sc-span={peakSpan}>
          <div data-sc-stage className="peak__stage">
            <div className="peak__text">
              <h2 className="ch__h">{t.verdad.h}<em>{t.verdad.h2}</em></h2>
              <button type="button" className="peak__next pressable" onClick={() => setTruthIndex((truthIndex + 1) % truths.length)}>{t.verdad.next}</button>
            </div>
            <TruthTag truth={truth[lang]} number={number} lang={lang} />
          </div>
        </section>

        {/* IV. Edición 01: the box turns, the lid lifts, the sachets rise with their tags. */}
        <section id="edicion" data-chapter="edicion" className="ch ch--nopal unbox" data-sc-act="pin" data-sc-span={boxSpan}>
          <div data-sc-stage className="unbox__stage">
            <div className="unbox__text">
              <p className="unbox__label">{t.edicion.label} · {t.edicion.name} · {t.edicion.house}</p>
              <h2 className="ch__h">{t.edicion.h}</h2>
              <ol className="unbox__steps">
                {t.edicion.steps.map((line, i) => <li key={line} style={{ '--k': i }}>{line}</li>)}
              </ol>
              <p className="ch__p unbox__p">{t.edicion.p}</p>
              <a className="ch__link" href="#colofon">{t.cta}</a>
              <p className="unbox__drawing">{t.edicion.drawing}</p>
            </div>
            <div className="unbox__media">
              <div className="drawer" role="img" aria-label={t.edicion.drawer}>
                <img className="drawer__inside" src="/scenes/box/ventana-0-sleeve-inside.webp" alt="" />
                <img className="drawer__face" src="/scenes/box/ventana-1-drawer.webp" alt="" />
                <img className="drawer__sleeve" src="/scenes/box/ventana-2-sleeve.webp" alt="" />
              </div>
            </div>
          </div>
        </section>

        {/* V. El libro de la casa (catalog pages from Supabase). */}
        <section id="libro" data-chapter="libro" className="ch ch--paper book" data-sc-act="flow">
          <Flipbook lang={lang} />
        </section>

        {/* VI. Por encargo. */}
        <section id="encargos" data-chapter="encargo" className="ch ch--dark commission" data-sc-act="flow">
          <div className="commission__head">
            <h2 className="ch__h" data-sc-in>{t.encargo.h}</h2>
          </div>
          <ol className="commission__rows">
            {t.encargo.rows.map(([title, body], i) => (
              <li key={title} data-sc-reveal="up" data-sc-reveal-at={`${0.1 + i * 0.07} ${0.3 + i * 0.07}`}>
                <h3>{title}</h3><p>{body}</p>
              </li>
            ))}
          </ol>
          <p className="commission__note">{t.encargo.note}</p>
          <div className="commission__form"><InquiryForm lang={lang} /></div>
        </section>

        {/* VII. Colofón: the close resolves and holds. */}
        <section id="colofon" data-chapter="colofon" className="ch ch--copal colophon" data-sc-act="flow">
          <div className="colophon__plate" data-sc-in data-sc-stagger="80">
            <p className="colophon__label">{t.colofon.label}</p>
            <h2 className="ch__h">{t.colofon.h}</h2>
            <p className="ch__p">{t.colofon.p}</p>
            <div className="colophon__form"><WaitlistForm lang={lang} /></div>
          </div>
          <footer className="colophon__foot">
            <span className="folio__mark">TECITO <span>DE LA VERDAD</span></span>
            <small>{t.colofon.small}</small>
          </footer>
        </section>
      </main>
    </div>
  );
}
