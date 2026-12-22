// En-tête d'une fiche projet avec un écran : la présentation à gauche, une
// fenêtre de navigateur penchée en 3D à droite, qui se redresse au scroll
// (initHeroEcran dans src/main.js) ; les captures s'y succèdent en fondu.
//
// Props : slug, eyebrow, titre, accroche (HTML simple), liens [{ href, label }]
// (le 1er est mis en avant), url (texte de la barre d'adresse),
// captures [{ src, alt, width, height }], stickers [{ texte, couleur ('lilas'|'pervenche'), x, y, r }]
import { projets, projetLocal } from '../../data/projets';
import { t, chemin } from '../../i18n';

export default function HeroEcran({ slug, eyebrow, titre, accroche, liens = [], url, captures = [], stickers = [], lang = 'fr' }) {
  const ui = t(lang);
  const projet = projetLocal(projets.find((p) => p.slug === slug), lang);
  const meta = [eyebrow, projet && !/\d{4}/.test(eyebrow ?? '') ? projet.annee : null].filter(Boolean).join(' · ');

  return (
    <header className="pj-hero pj-ecran" data-case-hero="" data-ecran="">
      <div className="container">
        <nav className="pj-hero__retour" aria-label={ui.filAriane}>
          <a className="lien-fleche" href={chemin(lang, '/projets/')}><span className="fleche fleche--retour" aria-hidden="true">←</span>{ui.projets}</a>
        </nav>

        <div className="pj-ecran__grille">
          <div className="pj-ecran__texte">
            <h1 className="pj-hero__titre pj-ecran__titre" data-split="">{titre}</h1>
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
          <div className="pj-ecran__scene" data-ecran-scene="">
            <div className="pj-ecran__fenetre" data-ecran-fenetre="">
              <div className="pj-ecran__barre" aria-hidden="true">
                <span className="pj-ecran__points"><i /><i /><i /></span>
                {url && <span className="pj-ecran__url">{url}</span>}
              </div>
              <div className="pj-ecran__captures" data-ecran-captures="" style={captures[0] ? { aspectRatio: `${captures[0].width} / ${captures[0].height}` } : undefined}>
                {captures.map((c, i) => (
                  <img
                    key={c.src}
                    src={c.src}
                    alt={c.alt}
                    width={c.width}
                    height={c.height}
                    className={i === 0 ? 'est-visible' : undefined}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : undefined}
                  />
                ))}
              </div>
            </div>
            {stickers.map((s) => (
              <span
                key={s.texte}
                className={`pj-ecran__sticker pj-ecran__sticker--${s.couleur ?? 'lilas'}`}
                style={{ '--x': s.x, '--y': s.y, '--r': s.r }}
                data-ecran-sticker=""
              >
                {s.texte}
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
