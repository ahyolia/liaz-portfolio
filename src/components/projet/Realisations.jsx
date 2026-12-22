// Section « Ce que j'ai fait » : une ligne par mission, tout visible d'un coup
// d'œil (pas de carrousel). Texte d'un côté (titre, mon rôle, ce que j'ai fait,
// liens), visuel de l'autre ; les côtés alternent sur grand écran. Une 2e image
// se pose en carte par-dessus la première. Clic sur une image : agrandie.
//
// Props : titre, missions [{ titre, role, texte, images [{ src, alt, width, height }], liens? [{ href, label }] }]
import { t } from '../../i18n';

export default function Realisations({ titre, missions, lang = 'fr' }) {
  const ui = t(lang);
  return (
    <section id="realisations" className="pj-section pj-feuille" aria-labelledby="titre-realisations">
      <div className="container">
        <h2 id="titre-realisations" className="pj-titre reveal">{titre ?? ui.realisations}</h2>
        <ol className="pj-reals list-reset" data-lightbox="">
          {missions.map((m, i) => (
            <li key={m.titre} className="pj-real reveal">
              <div className="pj-real__texte">
                <p className="pj-real__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="pj-real__titre">{m.titre}</h3>
                {m.role && <p className="pj-real__role"><span>{m.role}</span></p>}
                <p dangerouslySetInnerHTML={{ __html: m.texte }} />
                {m.liens?.length > 0 && (
                  <p className="pj-real__liens">
                    {m.liens.map((l) => {
                      const externe = l.href.startsWith('http');
                      return <a key={l.href} className="lien-fleche" href={l.href}>{l.label}<span className="fleche" aria-hidden="true">{externe ? '↗' : '→'}</span></a>;
                    })}
                  </p>
                )}
              </div>
              <div className={m.images.length > 1 ? 'pj-real__visuel pj-real__visuel--duo' : 'pj-real__visuel'}>
                {m.images.map((img, j) => (
                  <img key={img.src} data-parallaxe={j === 0 ? '0.6' : '1.8'} src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
