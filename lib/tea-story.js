// The three short story cards shown after a scan. Built only from the supplier
// reference facts in tea-library.js, so the story never claims an origin, farm or
// benefit that nobody has confirmed.

export function storyForTea(tea, lang = 'es') {
  if (!tea) return [];
  const en = lang === 'en';
  return [
    {
      kicker: en ? 'What is in your cup' : 'Lo que hay en tu taza',
      title: tea.name,
      text: tea[en ? 'en' : 'es']
    },
    {
      kicker: en ? 'Inside the blend' : 'Dentro de la mezcla',
      title: en ? 'Read it slowly' : 'Léela despacio',
      text: tea.ingredients,
      note: en ? 'Supplier information.' : 'Información del proveedor, en inglés.'
    },
    {
      kicker: en ? 'The pause' : 'La pausa',
      title: `${tea.temp}°C · ${tea.minutes} min`,
      text: en
        ? `${tea.dose}. Pour, wait, and leave the phone face down until it is ready.`
        : `${tea.dose}. Sirve, espera y deja el teléfono boca abajo hasta que esté listo.`
    }
  ];
}
