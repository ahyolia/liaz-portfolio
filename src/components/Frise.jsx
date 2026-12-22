// Expériences pros (page À propos) : une étape par poste, du plus récent au
// plus ancien. Sur grand écran, l'année reste collée à gauche pendant qu'on
// lit le poste (position: sticky). Données : src/data/experiences.js ;
// styles : .postes dans src/styles/apropos.css.
//
// Chaque poste : intitulé, entreprise, outils, une phrase de résumé, puis une
// ligne par mission (vignette à gauche, titre, mon rôle au marqueur beurre,
// ce que j'ai fait, ce que ça a donné), et un lien vers le détail.
export default function Frise({ etapes }) {
  return (
    <ol className="postes list-reset">
      {etapes.map((xp) => (
        <li key={xp.titre} className="poste">
          <p className="poste__repere">
            <span className="poste__annee">{xp.annee}</span>
            <span className="poste__type">{xp.duree ? `${xp.type} · ${xp.duree}` : xp.type}</span>
          </p>
          <article className="poste__carte reveal">
            <div className="poste__tete">
              {xp.logo && (
                <span className="poste__logo">
                  <img src={xp.logo.src} alt="" width={xp.logo.width} height={xp.logo.height} loading="lazy" />
                </span>
              )}
              <div>
                <h3 className="poste__titre">{xp.titre}</h3>
                <p className="poste__entreprise">{xp.entreprise}{xp.lieu && <span> · {xp.lieu}</span>}</p>
                {xp.outils?.length > 0 && <p className="poste__outils">{xp.outils.join(' · ')}</p>}
              </div>
            </div>
            {xp.resume && <p className="poste__resume">{xp.resume}</p>}

            <ul className="poste__missions list-reset" data-lightbox="">
              {xp.missions.map((m) => (
                <li key={m.titre} className={m.image ? 'poste__mission poste__mission--image' : 'poste__mission'}>
                  {m.image && <img className={m.image.entiere ? 'poste__vignette poste__vignette--entiere' : 'poste__vignette'} src={m.image.src} alt={m.image.alt} width={m.image.width} height={m.image.height} loading="lazy" />}
                  <div className="poste__mission-texte">
                    <h4 className="poste__mission-titre">{m.titre}</h4>
                    {m.role && <p className="poste__role"><span>{m.role}</span></p>}
                    <p>{m.texte}</p>
                    {m.declinaisons?.length > 0 && (
                      <div className="poste__declinaisons">
                        {m.declinaisons.map((d) => <img key={d.src} src={d.src} alt={d.alt} width={d.width} height={d.height} loading="lazy" />)}
                      </div>
                    )}
                    {(m.resultat || m.lien) && (
                      <p className="poste__suite">
                        {m.resultat && <span className="poste__resultat">{m.resultat}</span>}
                        {m.lien && <a className="lien-fleche" href={m.lien.href}>{m.lien.titre}<span className="fleche" aria-hidden="true">→</span></a>}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {xp.fiche && (
              <p className="poste__fiche">
                <a className="lien-fleche" href={xp.fiche.href}>{xp.fiche.titre}<span className="fleche" aria-hidden="true">→</span></a>
              </p>
            )}
          </article>
        </li>
      ))}
    </ol>
  );
}
