// Layout racine des pages anglaises (sous /en/). Même squelette que le français
// (components/Squelette.jsx), avec <html lang="en"> et les textes d'interface anglais.
// Open Graph : même principe que src/app/(fr)/layout.jsx, avec l'image anglaise.
import Squelette from '../../components/Squelette';
import { SITE_URL } from '../../data/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Camélia Amin Handoyo — Portfolio',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    siteName: 'Camélia Amin Handoyo — Portfolio',
    locale: 'en_US',
    alternateLocale: 'fr_FR',
    images: [{ url: '/og/apercu-en.png?v=2', width: 1200, height: 630, alt: 'Camélia Amin Handoyo, full-stack developer focused on front-end & UI/UX, available in Nouméa from March to July 2027' }],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return <Squelette lang="en">{children}</Squelette>;
}
