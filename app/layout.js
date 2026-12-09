import '@fontsource-variable/bodoni-moda/opsz.css';
import '@fontsource-variable/bodoni-moda/opsz-italic.css';
import '@fontsource-variable/geist/index.css';
import './globals.css';

export const metadata = {
  title: 'Tecito de La Verdad · Encuentra tu verdad',
  description:
    'Casa de ediciones de té en la Ciudad de México. Ediciones finitas: aparecen una vez, viven una temporada y se retiran. Cada etiqueta guarda una verdad.',
  openGraph: {
    title: 'Tecito de La Verdad',
    description: 'Cada taza contiene una verdad.',
    type: 'website',
    locale: 'es_MX'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {/* Without JavaScript the scroll engine never marks entrances as done,
            so the page would stay invisible. Show everything instead. */}
        <noscript>
          <style>{'[data-sc-in],[data-sc-stagger]>*{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
