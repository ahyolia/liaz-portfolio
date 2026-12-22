// Hero de l'accueil : mon nom, mon métier, et trois « bumper stickers »
// (autocollants de pare-chocs) qui disent qui je suis et quand je suis
// disponible. Textes : ./textes.jsx ; styles : src/styles/accueil.css ;
// animation d'entrée : initHeroEntree dans src/main.js.
import { TEXTES } from './textes';

export default function HeroVivant({ lang = 'fr' }) {
  const t = TEXTES[lang];

  return (
    <section className="hv" aria-labelledby="hv-nom">
      <div className="container hv__grille">
        <div className="hv__texte">
          {/* Les lettres sont découpées par main.js (initLettres) ; aria-label garde
               un nom lisible d'un bloc pour les lecteurs d'écran */}
          <h1 id="hv-nom" className="hv__nom" aria-label={t.nom.join(' ')} data-lettres="">
            <span className="hv__ligne">{t.nom[0]}</span>
            <span className="hv__ligne">{t.nom[1]}</span>
          </h1>
          <p className="hv__metier">{t.metier}</p>
          <p className="hv__actions cluster">
            <a className="btn" href="#projets" data-magnetique="">{t.voirProjets}</a>
            <a className="btn btn--ghost" href="/cv/CV.pdf" download hrefLang={t.cvLangue} data-magnetique="">{t.cv}</a>
          </p>
        </div>

        <ul className="bumpers list-reset" data-bumpers="">
          {t.bumpers.map((b) => (
            <li key={b.couleur} className={`bumper bumper--${b.couleur}`} data-bumper="">
              <img className="bumper__image" src={`/images/perso/stickers/${b.image}.png`} alt={b.alt} />
              <p className="bumper__texte">
                {b.texte}
                {b.sous && <span className="bumper__sous">{b.sous}</span>}
              </p>
              <p className="bumper__mentions" aria-hidden="true">
                <span>{t.bumperSignature}</span>
                <span>liaz-portfolio.netlify.app</span>
                <span>Nouméa, NC · 98800</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
