// Section « Mon apport » : une carte par casquette (2 ou 3 côte à côte),
// sur les couleurs de la palette (pervenche, lilas, jaune beurre), avec ce que
// j'y ai fait en liste simple.
//
// Props : titre, casquettes [{ titre, texte, competences }],
// tampon { texte, label } (texte en HTML, ex. "~180<br />commits" ; affiché en bumper prune)
import { t } from '../../i18n';

export default function Apport({ titre, casquettes, tampon, lang = 'fr' }) {
  const ui = t(lang);
  return (
    <section className="pj-section" aria-labelledby="role">
      <div className="container">
        <h2 id="role" className="pj-titre reveal">{titre ?? ui.apport}</h2>
        <div className={casquettes.length > 2 ? 'pj-apport pj-apport--3' : 'pj-apport'}>
          {casquettes.map((c) => (
            <article key={c.titre} className="pj-apport__carte reveal">
              <h3 className="pj-apport__titre">{c.titre}</h3>
              <p>{c.texte}</p>
              <ul className="pj-apport__liste list-reset">
                {c.competences.map((comp, j) => <li key={j}>{comp}</li>)}
              </ul>
            </article>
          ))}
        </div>
        {tampon && (
          <p className="bumper bumper--prune pj-apport__bumper" data-bumper-colle="" aria-label={tampon.label}>
            <span className="bumper__texte" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tampon.texte }} />
          </p>
        )}
      </div>
    </section>
  );
}
