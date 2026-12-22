// Carte d'un projet sur la page Projets : grande image, puis titre et année,
// cadre, résumé et mots-clés, en texte simple (les domaines sont dans les filtres). Style « éditorial épuré » : pas de décor, l'image
// porte la carte (styles : .project-card dans src/styles/sections.css).
// projet : un élément de src/data/projets.js ; cache : masquée par le filtre (ProjectGrid)
import { lienProjet, projetLocal } from '../data/projets';

export default function ProjectCard({ projet: brut, lang = 'fr', cache = false }) {
  const projet = projetLocal(brut, lang);
  return (
    <li className="card project-card reveal" hidden={cache}>
      <div className="card__media project-card__media">
        <img src={projet.image.src} alt="" width={projet.image.width} height={projet.image.height} loading="lazy" />
      </div>
      <div className="project-card__tete">
        <h2 className="project-card__titre"><a className="card__link" href={lienProjet(projet, lang)}>{projet.titre}</a></h2>
        <p className="project-card__annee">{projet.annee}</p>
      </div>
      <p className="project-card__cadre">{projet.cadre}</p>
      <p className="project-card__resume">{projet.resume} {projet.aRemplacer && <span className="todo">À REMPLACER</span>}</p>
      {projet.resultat && <p className="project-card__resultat">{projet.resultat}</p>}
      <ul className="project-card__tags list-reset">{projet.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
    </li>
  );
}
