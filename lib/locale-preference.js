// An explicit valid URL choice takes precedence over a stored preference.
// Read storage lazily so an explicit choice still works in privacy-denied contexts.
export function resolveLocalePreference(search, readSavedLocale) {
  const query = new URLSearchParams(search).get('lang');
  if (query === 'en' || query === 'es') return query;

  try {
    const saved = readSavedLocale();
    if (saved === 'en' || saved === 'es') return saved;
  } catch {}

  return 'es';
}
