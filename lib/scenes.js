// Layer stacks for the scroll-world run (design/runs/2026-12-09-tecito-home/scroll).
//
// Each scene has a flat poster that always works, and an optional layer stack
// produced by stages 03 and 04 (Nano Banana decompose, checked by check_layers.py).
// While `layers` is empty the page shows the poster with no parallax, so it never
// claims depth it does not have. When the layers pass stage 04, list them here
// back to front; the page needs no other change.
//
// rate: data-sc-parallax value for that plane (hundreds of px across the act).
// Adjacent planes should differ by a little, not a lot (devices.md section 6).

const S3 = 'https://v3b.fal.media/files/b/0aa63d1e/WKz2Oaw-3DDRRE2UoDt0x_3464686dd69c4f9292fa67f08dcb8151.jpg';

export const scenes = {
  pausa: {
    poster: S3,
    width: 2752,
    height: 1536,
    alt: {
      es: 'Dos personas comparten té en una terraza de la Ciudad de México al atardecer.',
      en: 'Two people share tea on a Mexico City rooftop at sunset.'
    },
    caption: {
      es: 'La pausa. Imagen generada para la casa; no muestra clientes ni personal.',
      en: 'The pause. Image generated for the house; it does not show customers or staff.'
    },
    // Planned planes (score.md): sky and skyline -1.4, railing -0.9,
    // woman with table -0.5, man in the foreground 0. Empty until stage 04 passes.
    layers: [],
    phoneLayers: []
  }
};
