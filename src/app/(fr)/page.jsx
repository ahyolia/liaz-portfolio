import ProjectSlide from '../../components/ProjectSlide';
import HeroDesk from '../../components/HeroDesk';
import { projetsALaUne } from '../../data/projets.js';
import ContactBand from '../../components/ContactBand';

// Seuls les projets marqués aLaUne (src/data/projets.js) sont affichés.
// Le carrousel démarre centré sur la 2e carte : on y place le 1er projet
// à la une, avec le dernier à sa gauche.
const aLaUne = projetsALaUne.length > 2 ? [projetsALaUne.at(-1), ...projetsALaUne.slice(0, -1)] : projetsALaUne;

export const metadata = {
  title: "Camélia Amin Handoyo — Portfolio",
  description: "Portfolio de Camélia Amin Handoyo, développeuse web front-end et designer UI/UX à Nouméa, disponible en CDD de mars à juillet 2027.",
};

export default function Page() {
  return (
    <main id="contenu">
      {/* Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <p className="hero__word reveal">Portfolio</p>

          {/* Table de travail : objets déplaçables (voir src/components/HeroDesk.jsx) */}
          <HeroDesk>
            <div className="hero__skills receipt-wrap">
              <div className="receipt stack">
                <p className="receipt__title">Au menu</p>
                <ul className="list-reset stack" style={{ "--flow": "var(--space-2xs)" }}>
                  <li className="receipt__row"><span>Dev web</span><span>×1</span></li>
                  <li className="receipt__row"><span>UI/UX design</span><span>×1</span></li>
                  <li className="receipt__row"><span>Graphisme</span><span>×1</span></li>
                  <li className="receipt__row"><span>Motion design</span><span>×1</span></li>
                  <li className="receipt__row"><span>Vidéo</span><span>×1</span></li>
                  <li className="receipt__row"><span>3D interactive</span><span>×1</span></li>
                </ul>
                <p className="receipt__row receipt__total"><span>Total</span><span>6 en 1</span></p>
                <span className="barcode" aria-hidden="true"></span>
              </div>
            </div>
          </HeroDesk>

          <h1 className="hero__name reveal">Camélia<br />Amin Handoyo</h1>
        </div>
      </section>

      {/* Aperçu « à propos » */}
      <section className="band band--aqua torn-top torn-bottom about-preview" aria-labelledby="titre-about">
        <div className="container about-preview__inner">
          <figure className="polaroid reveal">
            <span className="tape" aria-hidden="true"></span>
            <img src="/images/perso/photo-camelia.jpg" alt="Camélia, souriante, fait un cœur avec ses mains à côté d'une rose géante" width="1100" height="1320" />
          </figure>

          <div className="stack reveal" style={{ "--flow": "var(--space-m)" }}>
            <div>
              <h2 id="titre-about" className="about-preview__title">Camélia ?</h2>
              <p className="about-preview__subtitle">Développeuse fullstack, spécialité front-end &amp; UI/UX</p>
            </div>
            <p>
              Diplômée d'un <strong>BUT MMI</strong> (parcours Développement web et dispositifs interactifs),
              je termine une année d'<strong>alternance chez Offratel (Lagoon)</strong> en développement front-end et UI/UX.
              Basée à <strong>Nouméa</strong>, je code, conçois des interfaces et crée des visuels.
              J'aime le <strong>contact humain</strong> et échanger avec les personnes pour qui je travaille, pour bien comprendre leur besoin.
              J'ai besoin de savoir que ce que je construis leur sert <strong>vraiment</strong>.
              Fan de mangas et de dramas, je nourris ma curiosité de culture pop.
            </p>
            <p>
              Je recherche un <strong>CDD à Nouméa de mars à juillet 2027</strong>, comme <strong>développeuse web</strong> (front-end ou full-stack)
              ou <strong>designer UI/UX</strong>, avant de partir en métropole pour un <strong>master en création numérique</strong>
              (interaction humain-machine, design graphique, design d'expérience…).
            </p>
            {/* Disponibilité, en post-it : même info que l'encart du CV */}
            <p className="postit dispo">
              <span className="dispo__titre">Disponible !</span>
              <strong>CDD de mars à juillet 2027</strong>
              <span>Nouméa et Grand Nouméa · temps plein</span>
            </p>
            <p className="cluster">
              <a className="btn" href="/cv/CV.pdf" download>Télécharger mon CV</a>
              <a className="btn btn--ghost" href="/a-propos/#contact">Me contacter</a>
              <a className="btn btn--ghost" href="/a-propos/#outils">Mes outils et logiciels</a>
            </p>
          </div>

        </div>
      </section>

      {/* Projets à la une */}
      <section className="showcase" aria-labelledby="titre-projets">
        <div className="container">
          <h2 id="titre-projets" className="showcase__title reveal">Mes meilleurs projets !</h2>
        </div>

        <div data-carousel-root>
          {/* Une carte par projet : la liste est dans src/data/projets.js */}
          <ul className="carousel" data-carousel data-carousel-start={aLaUne.length > 2 ? 1 : 0} tabIndex="0" aria-labelledby="titre-projets">
            {aLaUne.map((projet) => <ProjectSlide key={projet.slug} projet={projet} />)}
          </ul>

          <div className="carousel-nav">
            <button type="button" className="carousel-btn carousel-btn--prev" data-carousel-prev aria-label="Projet précédent">
              <svg className="icon" aria-hidden="true"><use href="/icons.svg#arrow"></use></svg>
            </button>
            <button type="button" className="carousel-btn" data-carousel-next aria-label="Projet suivant">
              <svg className="icon" aria-hidden="true"><use href="/icons.svg#arrow"></use></svg>
            </button>
          </div>
        </div>

        <p className="showcase__cta">
          <a className="btn btn--ghost" href="/projets/">Voir toutes mes réalisations</a>
        </p>
      </section>

      {/* Contact */}
      <ContactBand />
    </main>
  );
}
