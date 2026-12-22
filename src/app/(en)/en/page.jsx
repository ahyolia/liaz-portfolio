// Accueil, version anglaise (/en/). Même contenu que le français :
// src/components/accueil/Accueil.jsx (textes dans src/components/accueil/textes.jsx).
import Accueil from '../../../components/accueil/Accueil';

export const metadata = {
  title: 'Camélia Amin Handoyo — Portfolio',
  description: 'Portfolio of Camélia Amin Handoyo, front-end web developer and UI/UX designer in Nouméa, available for a fixed-term job from March to July 2027.',
  alternates: { languages: { fr: '/' } },
};

export default function Page() {
  return <Accueil lang="en" />;
}
