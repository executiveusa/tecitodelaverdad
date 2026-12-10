// What a guest gets for finishing the ritual.
//
// Every guest who reaches the end gets the same reward, whether or not they leave
// a review and whatever the review says. A reward tied to a review, or to a good
// review, is not allowed here.
//
// mode 'circle': joining the private circle (existing waitlist RPC) with early
//   access to the first edition. No chance involved.
// drawEnabled: a random prize draw. Off. In Mexico a draw that depends on chance
//   generally needs a SEGOB permit (Ley Federal de Juegos y Sorteos); confirm with
//   a lawyer and add official rules before turning anything like it on.
export const REWARD = {
  mode: 'circle',
  drawEnabled: false,
  es: {
    title: 'Tu sello de la verdad',
    body: 'Por completar el ritual: acceso anticipado a la Edición 01 para el Círculo privado. Es igual para todos, dejes o no tu opinión.'
  },
  en: {
    title: 'Your seal of truth',
    body: 'For completing the ritual: early access to Edition 01 for the private circle. It is the same for everyone, whether or not you leave a review.'
  }
};
