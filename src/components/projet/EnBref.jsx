// Section « En bref » : l'essentiel du projet, lisible en 30 secondes, juste
// sous l'en-tête. Quatre cases (le besoin, mon rôle, le résultat mis en avant
// en jaune beurre, les outils), le statut en bumper.
//
// Props : points [{ label, texte, resultat? }] (texte en HTML simple),
// statut (bumper collé sur la case résultat)
import { t } from '../../i18n';

export default function EnBref({ points, statut, lang = 'fr' }) {
  const ui = t(lang);
  return (
    <section className="pj-section pj-bref" aria-labelledby="en-bref">
      <div className="container">
        <h2 id="en-bref" className="visually-hidden">{ui.enBref}</h2>
        <dl className="pj-bref__grille">
          {points.map((p) => (
            <div key={p.label} className={p.resultat ? 'pj-bref__case pj-bref__case--resultat reveal' : 'pj-bref__case reveal'}>
              <dt className="pj-bref__label">{p.label}</dt>
              <dd className="pj-bref__texte" dangerouslySetInnerHTML={{ __html: p.texte }} />
              {p.resultat && statut && (
                <p className="bumper bumper--prune pj-bref__statut" data-bumper-colle="">
                  <span className="bumper__texte">{statut}</span>
                </p>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
