// Page À propos (/a-propos/) : tout le contenu est dans components/apropos/APropos.jsx,
// partagé avec la version anglaise.
import APropos from '../../../components/apropos/APropos';

export const metadata = {
  title: "À propos — Camélia Amin Handoyo",
  description: "Présentation, parcours, CV et contact de Camélia Amin Handoyo, diplômée d'un BUT MMI, disponible en CDD à Nouméa de mars à juillet 2027.",
};

export default function Page() {
  return <APropos lang="fr" />;
}
