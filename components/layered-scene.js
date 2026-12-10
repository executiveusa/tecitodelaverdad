'use client';

import { useEffect, useState } from 'react';

// A media column for the editorial grammar: image in its own column with a
// caption, never under type. With a layer stack it moves planes at different
// rates (data-sc-parallax, driven by the engine); without one it is a still.
export default function LayeredScene({ scene, lang }) {
  const [phone, setPhone] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 860px)');
    const update = () => setPhone(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const layers = phone && scene.phoneLayers.length ? scene.phoneLayers : scene.layers;
  const [ready, setReady] = useState(false);

  // Load every plane before swapping out the poster, so a half-built scene
  // never shows (hero-depth.md). Any failed plane keeps the poster.
  useEffect(() => {
    if (!layers.length) return;
    let alive = true;
    setReady(false);
    Promise.all(layers.map((l) => new Promise((res, rej) => {
      const im = new Image();
      im.onload = res;
      im.onerror = rej;
      im.src = l.src;
    }))).then(() => alive && setReady(true)).catch(() => alive && setReady(false));
    return () => { alive = false; };
  }, [layers]);

  const layered = layers.length > 0;

  return (
    <figure className={`scene ${layered ? 'scene--layered' : 'scene--still'}`}>
      <div className="scene__frame" style={{ aspectRatio: `${scene.width} / ${scene.height}` }}>
        {/* The poster always renders; the planes render from the start (so the
            scroll engine finds them when it mounts) but stay invisible until
            every plane has loaded. */}
        <img className="scene__still" src={scene.poster} alt={layered ? '' : scene.alt[lang]} decoding="async" />
        {layers.map((layer, i) => (
          <img
            key={layer.src}
            className="scene__plane"
            src={layer.src}
            alt={i === 0 ? scene.alt[lang] : ''}
            style={{ zIndex: i + 1, opacity: ready ? 1 : 0 }}
            data-sc-parallax={String(layer.rate)}
            decoding="async"
          />
        ))}
        <div className="scene__floor" aria-hidden="true" />
      </div>
      <figcaption>{scene.caption[lang]}</figcaption>
    </figure>
  );
}
