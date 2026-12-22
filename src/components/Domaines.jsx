// Domaines d'un projet (Développement, UX/UI…) en texte simple, séparés par
// des virgules (styles .domaines dans src/styles/accueil.css).
// ids : champ `domaines` de src/data/projets.js.
import { DOMAINES } from '../data/projets';

export default function Domaines({ ids = [], lang = 'fr', className = '' }) {
  const liste = DOMAINES.filter((d) => ids.includes(d.id));
  if (!liste.length) return null;
  return (
    <p className={`domaines ${className}`.trim()}>
      {liste.map((d) => (lang === 'en' ? d.labelEn : d.label)).join(', ')}
    </p>
  );
}
