// Section « Le contexte » : texte (children) et les outils en tuiles (logo +
// nom, comme sur la page À propos), et à droite la fiche du projet (cadre,
// durée, équipe…) avec le statut en bumper sticker jaune beurre.
//
// Props : titre, outils [{ nom, icone }] (icônes de public/images/tools/),
// fiche [{ label, valeur }], statut (collé sur la fiche)
import { t } from '../../i18n';

export default function Contexte({ titre, outils = [], fiche, statut, lang = 'fr', children }) {
  const ui = t(lang);
  return (
    <section className="pj-section" aria-labelledby="contexte">
      <div className="container pj-contexte">
        <div className="pj-contexte__texte reveal">
          <h2 id="contexte" className="pj-titre">{titre ?? ui.contexte}</h2>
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

        <div className="pj-fiche reveal">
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
        </div>
      </div>
    </section>
  );
}
