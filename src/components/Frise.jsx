// Expériences pros (page À propos) : une étape par poste, du plus récent au
// plus ancien. Sur grand écran, l'année reste collée à gauche pendant qu'on
// lit le poste (position: sticky). Données : src/data/experiences.js ;
// styles : .postes dans src/styles/apropos.css.
//
// Chaque étape : { annee, type, duree?, titre, entreprise, lieu?, logo?, resume?, missions }
//   missions : [{ titre, texte, liens?, images? }]
//   les images de toutes les missions forment une rangée de vignettes (visionneuse)
import { t } from '../i18n';

export default function Frise({ etapes, lang = 'fr' }) {
  return (
    <ol className="postes list-reset">
      {etapes.map((xp) => {
        const images = xp.missions.flatMap((m) => m.images ?? []);
        return (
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
                </div>
              </div>
              {xp.resume && <p className="poste__resume">{xp.resume}</p>}
              <ul className="poste__missions list-reset">
                {xp.missions.map((m) => (
                  <li key={m.titre} className="poste__mission">
                    <h4 className="poste__mission-titre">{m.titre}</h4>
                    <p>{m.texte}</p>
                    {m.liens?.length > 0 && (
                      <p className="poste__liens">
                        {m.liens.map((l) => <a key={l.href} className="lien-fleche" href={l.href}>{l.titre}<span className="fleche" aria-hidden="true">→</span></a>)}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              {images.length > 0 && (
                // Toutes les captures du poste : une rangée de vignettes,
                // un clic ouvre la visionneuse et permet de les faire défiler
                <div className="xp__vignettes" data-lightbox="" role="group" aria-label={t(lang).captures(images.length)} style={{ '--reste': `"+${Math.max(0, images.length - 4)}"` }} data-plus={images.length > 4 ? '' : undefined}>
                  {images.map((im) => <img key={im.src} src={im.src} alt={im.alt} width={im.width} height={im.height} loading="lazy" />)}
                </div>
              )}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
