// Accueil (/). Le contenu est partagé avec l'anglais : src/components/accueil/Accueil.jsx
// (textes dans src/components/accueil/textes.jsx).
import Accueil from '../../components/accueil/Accueil';

export const metadata = {
  title: "Camélia Amin Handoyo — Portfolio",
  description: "Portfolio de Camélia Amin Handoyo, développeuse web front-end et designer UI/UX à Nouméa, disponible en CDD de mars à juillet 2027.",
};

export default function Page() {
  return <Accueil lang="fr" />;
}
