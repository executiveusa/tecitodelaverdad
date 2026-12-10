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


export const scenes = {
  pausa: {
    // Plate s3 (MEDIA.md), captured at 1469x820 and cleaned of its two tiny
    // generated tags; layers made with free local tools (04_layers/free-route).
    poster: '/scenes/p1/pausa-poster.webp',
    width: 1469,
    height: 820,
    alt: {
      es: 'Dos personas comparten té en una terraza de la Ciudad de México al atardecer.',
      en: 'Two people share tea on a Mexico City rooftop at sunset.'
    },
    caption: {
      es: 'La pausa. Imagen generada para la casa; no muestra clientes ni personal.',
      en: 'The pause. Image generated for the house; it does not show customers or staff.'
    },
    // Back to front. Passed check_layers.py on 2026-12-09 (04_layers/p1).
    layers: [
      { src: '/scenes/p1/pausa-0-cielo.webp', rate: -0.7 },
      { src: '/scenes/p1/pausa-1-ciudad.webp', rate: -0.35 },
      { src: '/scenes/p1/pausa-2-mesa.webp', rate: 0 }
    ],
    // The phone uses the same stack with its own crop (experience.css).
    phoneLayers: []
  }
};
