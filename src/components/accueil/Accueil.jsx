// Accueil, partagé par le français (src/app/(fr)/page.jsx) et l'anglais
// (src/app/(en)/en/page.jsx). Textes : ./textes.jsx ; styles : src/styles/accueil.css ;
// animations : src/main.js (initLettres, initMarquee, initUne).
// Le lapin qui court en bas de l'écran pendant le scroll : <Coureur> (initCoureur dans main.js).
import HeroVivant from './HeroVivant';
import ContactBand from '../ContactBand';
import Coureur from './Coureur';
import { TEXTES } from './textes';
import { projetsALaUne, projetLocal, lienProjet } from '../../data/projets';
import { chemin } from '../../i18n';

export default function Accueil({ lang = 'fr' }) {
  const t = TEXTES[lang];
  const une = projetsALaUne.map((p) => projetLocal(p, lang));
  
  return (
    <main id="contenu">
      <HeroVivant lang={lang} />

      {/* Bandeau défilant des domaines, en long bumper sticker : décoratif (ils sont listés dans les projets) */}
      <div className="marquee-cadre" aria-hidden="true">
      <div className="marquee" data-marquee="">
        <div className="marquee__piste">
          {[0, 1].map((copie) => (
            <ul key={copie} className="marquee__groupe list-reset">
              {t.marquee.map((m) => (
                <li key={m.id} data-domaine={m.id}>{m.label}<span className="marquee__etoile">★</span></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      </div>

      {/* Projets à la une : défilent à l'horizontale pendant le scroll (grand écran) */}
      <section id="projets" className="une" aria-labelledby="titre-une" data-une="">
        <div className="container une__tete">
          <h2 id="titre-une" className="une__titre">{t.uneTitre}</h2>
          <a className="lien-fleche une__tous" href={chemin(lang, '/projets/')}>{t.uneTous}<span className="fleche" aria-hidden="true">→</span></a>
        </div>

        {/* Mobile et tablette : carrousel au doigt, avec flèches (initCarousels dans main.js) */}
        <div className="une__fenetre" data-carousel-root="">
          <ol className="une__piste list-reset" data-une-piste="" data-carousel="" data-carousel-start="0">
            {une.map((projet, i) => (
              <li key={projet.slug} className="une__carte card">
                <div className="une__media">
                  <img src={projet.image.src} alt="" width={projet.image.width} height={projet.image.height} loading={i ? 'lazy' : 'eager'} data-une-image="" />
                </div>
                {/* Même texte que les cartes de la page Projets (ProjectCard.jsx) */}
                <div className="une__infos">
                  <div className="project-card__tete">
                    <h3 className="une__nom project-card__titre"><a className="card__link" href={lienProjet(projet, lang)}>{projet.titre}</a></h3>
                    <p className="project-card__annee">{projet.annee}</p>
                  </div>
                  <p className="project-card__cadre">{projet.cadre}</p>
                  <p className="project-card__resume">{projet.resume}</p>
                  <ul className="project-card__tags list-reset">{projet.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
          {/* Mobile et tablette : flèches à gauche, « Voir tous les projets » à droite */}
          <div className="une__nav">
            <div className="carousel-nav une__fleches">
            <button type="button" className="carousel-btn carousel-btn--prev" data-carousel-prev="" aria-label={t.unePrec}>
              <svg className="icon" aria-hidden="true"><use href="/icons.svg#arrow"></use></svg>
            </button>
            <button type="button" className="carousel-btn" data-carousel-next="" aria-label={t.uneSuiv}>
              <svg className="icon" aria-hidden="true"><use href="/icons.svg#arrow"></use></svg>
            </button>
            </div>
            <a className="lien-fleche" href={chemin(lang, '/projets/')}>{t.uneTous}<span className="fleche" aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      {/* Présentation */}
      <section className="apropos" aria-labelledby="titre-apropos">
        <div className="container apropos__grille">
          <figure className="apropos__photo reveal" data-photo-revele="">
            <img src="/images/perso/photo-camelia.jpg" alt={t.photoAlt} width="1100" height="1320" loading="lazy" />
          </figure>
          <div className="stack reveal" style={{ '--flow': 'var(--space-m)' }}>
            <div>
              <h2 id="titre-apropos" className="apropos__titre">{t.aproposTitre}</h2>
              <p className="apropos__metier">{t.aproposMetier}</p>
            </div>
            <p>{t.presentation}</p>
            <p>{t.recherche}</p>
            <p className="cluster">
              <a className="btn" href="/cv/CV.pdf" download hrefLang={t.cvLangue} data-magnetique="">{t.cv}</a>
              <a className="btn btn--ghost" href={`${chemin(lang, '/a-propos/')}#contact`} data-magnetique="">{t.contact}</a>
              <a className="btn btn--ghost apropos__outils" href={`${chemin(lang, '/a-propos/')}#outils`} data-magnetique="">{t.outils}</a>
            </p>
          </div>
        </div>
      </section>

      <ContactBand lang={lang} />
      <Coureur lang={lang} />
    </main>
  );
}
