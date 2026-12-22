// En-tête d'une fiche projet (animations : initCaseHero dans src/main.js).
// Un lien de retour vers les projets, puis texte à gauche et scène des
// visuels à droite, sur le fond de la page.
// children = contenu de la scène à droite : captures (.phone-duo / .phone)
// et éléments flottants (.floaty avec --x, --y, --r, --size, --delay ; data-depth = parallaxe).
// Les .floaty.sticker deviennent des bumper stickers (lilas, ou pervenche avec
// .sticker--aqua) : voir src/styles/projet.css.
// titre accepte du JSX, ex. <>Aïma, l'appli qui <span className="mark">fidélise</span></>
//
// Props : slug (année lue dans src/data/projets.js), eyebrow (type de projet,
// affiché sous le titre avec l'année), titre, accroche (HTML simple),
// liens [{ href, label }] (le 1er est mis en avant), couleur (plus utilisée :
// la forme derrière les visuels est la même pour tous les projets)
import { projets, projetLocal } from '../../data/projets';
import { t, chemin } from '../../i18n';

export default function CaseHero({ slug, eyebrow, titre, accroche, liens = [], lang = 'fr', children }) {
  const ui = t(lang);
  const projet = projetLocal(projets.find((p) => p.slug === slug), lang);
  // L'eyebrow contient parfois déjà les années (« Alternance · 2026 → 2027 »)
  const meta = [eyebrow, projet && !/\d{4}/.test(eyebrow ?? '') ? projet.annee : null].filter(Boolean).join(' · ');

  return (
    <header className="pj-hero" data-case-hero="">
      <div className="container">
        <nav className="pj-hero__retour" aria-label={ui.filAriane}>
          <a className="lien-fleche" href={chemin(lang, '/projets/')}><span className="fleche fleche--retour" aria-hidden="true">←</span>{ui.projets}</a>
        </nav>

        <div className="pj-hero__grille">
          <div className="pj-hero__texte">
            <h1 className="pj-hero__titre" data-split="">{titre}</h1>
            {meta && <p className="pj-hero__meta">{meta}</p>}
            {accroche && <p className="lead pj-hero__accroche" dangerouslySetInnerHTML={{ __html: accroche }} />}

            {liens.length > 0 && (
              <div className="cluster pj-hero__liens">
                {liens.map((lien, i) => (
                  <a key={lien.href} className={i === 0 ? 'btn' : 'btn btn--ghost'} href={lien.href}>{lien.label}</a>
                ))}
              </div>
            )}
          </div>

          <div className="case-stage pj-hero__scene" data-stage="">
            {children}
          </div>
        </div>
      </div>
    </header>
  );
}
