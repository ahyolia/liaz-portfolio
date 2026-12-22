// Section « Le contexte » : texte (children) et les outils en tuiles (logo +
// nom, comme sur la page À propos), et à droite la fiche du projet (cadre,
// durée, équipe…) avec le statut en bumper sticker jaune beurre.
//
// Props : titre, outils [{ nom, icone }] (icônes de public/images/tools/),
// fiche [{ label, valeur }], statut (collé sur la fiche),
// sommaire [{ href, label }] (sans fiche : liens vers les sections, sous le titre)
import { t } from '../../i18n';

export default function Contexte({ titre, outils = [], fiche, statut, sommaire = [], lang = 'fr', children }) {
  // Sans fiche (elle est remplacée par « En bref ») : le texte seul, sur une colonne
  const ui = t(lang);
  return (
    <section className={fiche ? 'pj-section' : 'pj-section pj-feuille'} aria-labelledby="contexte">
      <div className={fiche ? 'container pj-contexte' : 'container pj-contexte pj-contexte--seul'}>
        {!fiche && (
          <div className="pj-contexte__tete reveal">
            <h2 id="contexte" className="pj-titre">{titre ?? ui.contexte}</h2>
            {/* Sommaire de la page, dans la colonne du titre */}
            {sommaire.length > 0 && (
              <nav className="pj-sommaire" aria-labelledby="sommaire-titre">
                <p id="sommaire-titre" className="pj-sommaire__titre">{ui.surCettePage}</p>
                <ul className="list-reset">
                  {sommaire.map((s) => (
                    <li key={s.href}>
                      <a className="pj-sommaire__lien" href={s.href}>{s.label}<span className="pj-sommaire__fleche" aria-hidden="true">↓</span></a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        )}
        <div className="pj-contexte__texte reveal">
          {fiche && <h2 id="contexte" className="pj-titre">{titre ?? ui.contexte}</h2>}
          {children}
          {outils.length > 0 && (
            <ul className="outils__liste pj-contexte__outils list-reset" aria-label={ui.technos}>
              {outils.map((outil) => (
                <li key={outil.nom} className="outil" data-outil="">
                  <img src={outil.icone} alt="" width="48" height="48" loading="lazy" />
                  {outil.nom}
                </li>
              ))}
            </ul>
          )}
        </div>

        {fiche && <div className="pj-fiche reveal">
          <dl className="pj-fiche__liste">
            {fiche.map((ligne) => (
              <div key={ligne.label} className="pj-fiche__ligne"><dt>{ligne.label}</dt><dd>{ligne.valeur}</dd></div>
            ))}
          </dl>
          {statut && (
            <p className="bumper bumper--beurre pj-fiche__statut" data-bumper-colle="">
              <span className="visually-hidden">{ui.statut} : </span>
              <span className="bumper__texte">{statut}</span>
            </p>
          )}
        </div>}
      </div>
    </section>
  );
}
