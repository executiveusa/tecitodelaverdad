'use client';

import { useEffect, useRef } from 'react';

// Mounts the vendored ScrollCraft engine (public/scrollcraft/, copied unchanged
// from vibe-engineering skills/scroll-world/vendor/scroll-craft/engine) on the
// given root once the page has hydrated, and re-measures when `layoutKey`
// changes (the language toggle changes line lengths).
const SRC = '/scrollcraft/scrollcraft.js';

function loadEngine() {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
  if (window.ScrollCraft) return Promise.resolve(window.ScrollCraft);
  if (window.__scLoading) return window.__scLoading;
  window.__scLoading = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SRC;
    s.async = true;
    s.onload = () => resolve(window.ScrollCraft);
    s.onerror = () => reject(new Error('scrollcraft failed to load'));
    document.head.appendChild(s);
  });
  return window.__scLoading;
}

export function useScrollCraft(rootRef, layoutKey) {
  const api = useRef(null);

  useEffect(() => {
    let alive = true;
    loadEngine()
      .then((SC) => {
        if (!alive || !rootRef.current || !SC) return;
        api.current = SC.mount(rootRef.current);
      })
      .catch(() => {
        // Engine missing: show every entrance so nothing stays hidden.
        document.documentElement.classList.add('sc-failed');
      });
    return () => {
      alive = false;
      if (api.current) api.current.destroy();
      api.current = null;
    };
  }, [rootRef]);

  useEffect(() => {
    if (!api.current) return;
    const id = requestAnimationFrame(() => api.current && api.current.layout());
    return () => cancelAnimationFrame(id);
  }, [layoutKey]);
}
