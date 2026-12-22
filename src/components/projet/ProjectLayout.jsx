// Gabarit d'une fiche projet, posé directement sur le fond ivoire (plus de
// feuille blanche), avec en bas une ligne discrète vers le projet suivant, calculé
// depuis src/data/projets.js (titre + petite vignette), et le lapin qui court comme sur l'accueil.
// Les sections (CaseHero, Contexte, Questions, Demarche, Apport, Galerie, Liens)
// se placent dans children, dans l'ordre voulu. Styles : src/styles/projet.css.
import { lienProjet, projetSuivant, projetLocal } from '../../data/projets';
import { t, chemin } from '../../i18n';
import Coureur from '../accueil/Coureur';

export default function ProjectLayout({ slug, lang = 'fr', children }) {
  const ui = t(lang);
  const suivant = projetLocal(projetSuivant(slug), lang);

  return (
    <main id="contenu">
      <article className="pj">
        {children}

        <nav className="container pj-suite" aria-label={ui.autresProjets}>
          <a className="lien-fleche pj-suite__tous" href={chemin(lang, '/projets/')}><span className="fleche fleche--retour" aria-hidden="true">←</span>{ui.tousLesProjets}</a>
          {suivant && suivant.slug !== slug && (
            <a className="pj-suite__suivant" href={lienProjet(suivant, lang)}>
              <span className="pj-suite__texte">
                <span className="pj-suite__label">{ui.projetSuivant}</span>
                <span className="pj-suite__titre">{suivant.titre} <span className="pj-suite__fleche" aria-hidden="true">→</span></span>
              </span>
              {suivant.image && <img className="pj-suite__vignette" src={suivant.image.src} alt="" width={suivant.image.width} height={suivant.image.height} loading="lazy" />}
            </a>
          )}
        </nav>
      </article>
      <Coureur lang={lang} />
    </main>
  );
}
