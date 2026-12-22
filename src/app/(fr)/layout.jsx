// Layout racine des pages françaises (à la racine du site : /, /projets/…).
// Le squelette (head, header, footer) est partagé avec l'anglais : components/Squelette.jsx.
// Chaque page (src/app/(fr)/**/page.jsx) déclare son titre dans `export const metadata`.
//
// Open Graph (aperçu quand on partage un lien sur LinkedIn, Messenger…) :
// Next.js reprend le title et la description de chaque page pour og:title et
// og:description ; ici on ne fixe que ce qui est commun (image, nom du site).
// L'image se régénère avec `npm run og` (scripts/generer-apercu-og.mjs) ;
// après chaque nouvelle image, augmenter ?v= pour que Discord, LinkedIn… la rechargent.
import Squelette from '../../components/Squelette';
import { SITE_URL } from '../../data/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Camélia Amin Handoyo — Portfolio',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    siteName: 'Camélia Amin Handoyo — Portfolio',
    locale: 'fr_FR',
    alternateLocale: 'en_US',
    images: [{ url: '/og/apercu-fr.png?v=2', width: 1200, height: 630, alt: "Camélia Amin Handoyo, développeuse fullstack spécialité front-end & UI/UX, disponible à Nouméa de mars à juillet 2027" }],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return <Squelette lang="fr">{children}</Squelette>;
}
