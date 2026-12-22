// Page À propos, partagée par le français (src/app/(fr)/a-propos/page.jsx) et
// l'anglais (src/app/(en)/en/a-propos/page.jsx). Textes : en bas de ce
// fichier (validés par Camélia, à modifier ici seulement) ; styles :
// src/styles/apropos.css ; animations : src/main.js (initPhotoHumeur,
// initBumpersColles, initOutils, et .reveal).
import Formations from '../Formations';
import Frise from '../Frise';
import Coureur from '../accueil/Coureur';
import { formations, formationsEn } from '../../data/formations';
import { experiences, experiencesEn } from '../../data/experiences';
import { outils } from '../../data/outils';
import { TEXTES as ACCUEIL } from '../accueil/textes';

const RESEAUX = [
  { href: 'https://www.linkedin.com/in/camelia-amin-handoyo/', label: 'LinkedIn', icone: 'linkedin' },
  { href: 'https://github.com/ahyolia', label: 'GitHub', icone: 'github' },
  { href: 'https://www.behance.net/camhdyo', label: 'Behance', icone: 'behance' },
  { href: 'https://www.instagram.com/caamhy/', label: 'Instagram', icone: 'instagram' },
];

// Petites mentions en bas des bumper stickers, comme sur l'accueil
function Mentions({ lang }) {
  return (
    <p className="bumper__mentions" aria-hidden="true">
      <span>{ACCUEIL[lang].bumperSignature}</span>
      <span>liaz-portfolio.netlify.app</span>
      <span>Nouméa, NC · 98800</span>
    </p>
  );
}

export default function APropos({ lang = 'fr' }) {
  const t = TEXTES[lang];

  return (
    <main id="contenu">
      {/* Présentation + photo qui change d'humeur au survol */}
      <section className="ap-intro" aria-labelledby="titre-page">
        <div className="container ap-intro__grille">
          <div className="ap-intro__texte">
            <h1 id="titre-page" className="ap-titre">{t.titre}</h1>
            {t.paragraphes}
          </div>

          {/* Deux photos superposées : je souris, et je boude quand on passe
               dessus (ou qu'on touche la photo) */}
          <figure className="ap-photo" data-photo-humeur="">
            <button type="button" className="ap-photo__bouton" aria-pressed="false" aria-label={t.photoBouton}>
              <img className="ap-photo__img ap-photo__img--sourire" src="/images/perso/camelia-fleurs-sourire.jpg" alt={t.photoSourire} width="750" height="900" />
              <img className="ap-photo__img ap-photo__img--boude" src="/images/perso/camelia-fleurs-boude.jpg" alt={t.photoBoude} width="750" height="900" loading="lazy" />
            </button>
            {/* Un seul sticker collé sur la photo : ma disponibilité */}
            <p className="ap-sticker">{t.dispo}</p>
          </figure>
        </div>

        <div className="container">
          <div className="bumper bumper--lilas ap-bumper" data-bumper-colle="">
            <img className="bumper__image" src="/images/perso/stickers/mini-moi-chapeau.png" alt="" loading="lazy" />
            <p className="bumper__texte">{t.annotation}</p>
            <Mentions lang={lang} />
          </div>
        </div>
      </section>

      {/* Expériences pros */}
      <section className="ap-section" aria-labelledby="titre-experiences">
        <div className="container">
          <h2 id="titre-experiences" className="ap-section__titre reveal">{t.experiences}</h2>
          <Frise etapes={lang === 'en' ? experiencesEn : experiences} />
        </div>
      </section>

      {/* Outils & logiciels : un fond pervenche aux bords en vagues, une tuile par outil */}
      {/* Formation */}
      <section className="ap-section" aria-labelledby="titre-formations">
        <div className="container">
          <h2 id="titre-formations" className="ap-section__titre reveal">{t.formations}</h2>
          <Formations formations={lang === 'en' ? formationsEn : formations} />
        </div>
      </section>

      <section id="outils" className="ap-outils" aria-labelledby="titre-outils">
        <div className="container">
          <h2 id="titre-outils" className="ap-section__titre">{t.outils}</h2>
          <div className="outils">
            {outils.map((famille) => (
              <div key={famille.id} className="outils__famille">
                <h3 className="outils__titre">{famille.titre[lang]}</h3>
                {famille.groupes.map((g) => (
                  <div key={g.titre.fr} className="outils__groupe">
                    <h4 className="outils__sous-titre">{g.titre[lang]}</h4>
                    <ul className="outils__liste list-reset">
                      {g.items.map(([nom, logo]) => (
                        <li key={nom} className="outil" data-outil="">
                          <img src={`/images/tools/${logo}.svg`} alt="" width="48" height="48" loading="lazy" />
                          {nom}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact + CV. Ordre de lecture : le titre, le CV (aperçu de la vraie
           page + bouton principal), m'écrire, puis les réseaux.
           L'aperçu est la 1re page de public/cv/CV.pdf : à régénérer
           (public/images/perso/cv-apercu.jpg) quand le CV change. */}
      <section className="ap-contact" aria-labelledby="contact">
        <div className="container ap-contact__grille">
          <div className="ap-contact__texte">
            <h2 id="contact" className="ap-section__titre ap-contact__titre">{t.contactTitre}</h2>
            <p className="ap-contact__intro">{t.contactIntro}</p>
            <div className="ap-contact__actions">
              <a className="btn ap-contact__cv-bouton" href="/cv/CV.pdf" download hrefLang="fr">
                <svg className="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v12m0 0-5-5m5 5 5-5M5 20h14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {t.cvBouton}
              </a>
              <a className="btn btn--ghost" href="mailto:camhdyo@gmail.com">
                <svg className="icon" aria-hidden="true"><use href="/icons.svg#mail"></use></svg>
                {t.ecrire}
              </a>
            </div>
            <a className="ap-contact__mail" href="mailto:camhdyo@gmail.com">camhdyo@gmail.com</a>
            <ul className="ap-contact__reseaux list-reset" aria-label={t.reseaux}>
              {RESEAUX.map((r) => (
                <li key={r.label}><a href={r.href}><svg className="icon" aria-hidden="true"><use href={`/icons.svg#${r.icone}`}></use></svg>{r.label}</a></li>
              ))}
            </ul>
          </div>

          <figure className="ap-cv">
            <a className="ap-cv__feuille" href="/cv/CV.pdf" download hrefLang="fr" data-cv-feuille="" tabIndex={-1} aria-hidden="true">
              <img src="/images/perso/cv-apercu.jpg" alt="" width="828" height="1170" loading="lazy" />
            </a>
            <div className="bumper bumper--beurre ap-cv__bumper" data-bumper-colle="" aria-hidden="true">
              <p className="bumper__texte">{t.cvTitre}</p>
            </div>
          </figure>
        </div>
      </section>

      <Coureur lang={lang} />
    </main>
  );
}

const TEXTES = {
  fr: {
    titre: 'À propos',
    dispo: 'Dispo mars → juillet 2027',
    paragraphes: (
      <>
        <p>
          Je suis Camélia, diplômée d'un BUT MMI,
          parcours <strong>Développement web et dispositifs interactifs</strong>, à Nouméa.
          Je termine une année d'alternance chez Offratel (Lagoon) comme développeuse front-end et UI/UX, jusqu'en février 2027.
          J'ai choisi la MMI parce que j'aime autant comprendre comment les choses fonctionnent que soigner leur apparence,
          et le web est l'endroit où les deux se rencontrent.
        </p>
        <p>
          En dehors des cours, je lis beaucoup (surtout des mangas et des manhwas), j'enchaîne les dramas et les animes,
          et je suis toujours partante pour une bonne dose de culture pop. J'ai aussi la petite manie
          de tester toutes les interfaces que je croise, pour comprendre ce qui les rend agréables (ou frustrantes !).
        </p>
        <p>
          Je recherche un <strong>CDD à Nouméa de mars à juillet 2027</strong>, en développement web (front-end ou full-stack)
          ou en design UI/UX. Ensuite, je pars en métropole pour un master en création numérique.
        </p>
      </>
    ),
    annotation: "J'adore tester les interfaces des jeux vidéo… beaucoup moins y jouer, je perds tout le temps 😅",
    photoSourire: 'Camélia souriante devant une grille couverte de bougainvilliers',
    photoBoude: 'Camélia qui boude, la joue dans la main, devant les mêmes bougainvilliers',
    photoBouton: 'Changer mon humeur sur la photo',
    formations: 'Ma formation',
    experiences: 'Mes expériences pros',
    outils: 'Mes outils & logiciels',
    contactTitre: 'On en parle ?',
    contactIntro: 'Disponible en CDD de mars à juillet 2027 à Nouméa. Une opportunité, une question, un projet ? Écris-moi, je réponds avec plaisir.',
    reseaux: 'Mes réseaux',
    cvTitre: 'Mon CV',
    cvBouton: 'Télécharger mon CV (PDF)',
    ecrire: "M'écrire",
  },
  en: {
    titre: 'About',
    dispo: 'Available Mar → Jul 2027',
    paragraphes: (
      <>
        <p>
          I'm Camélia, a BUT MMI graduate (a French bachelor's degree in multimedia and the web)
          from the <strong>Web development and interactive devices</strong> track, in Nouméa.
          I'm finishing a year of work-study at Offratel (Lagoon) as a front-end developer and UI/UX designer, until February 2027.
          I chose MMI because I love understanding how things work just as much as making them look good,
          and the web is where the two meet.
        </p>
        <p>
          Outside of class, I read a lot (mostly manga and manhwa), binge dramas and anime,
          and I'm always up for a good dose of pop culture. I also have a little habit
          of testing every interface I come across, to understand what makes it pleasant (or frustrating!).
        </p>
        <p>
          I'm looking for a <strong>fixed-term job in Nouméa from March to July 2027</strong>, in web development (front-end or full-stack)
          or UI/UX design. After that, I'm moving to mainland France for a master's in digital creation.
        </p>
      </>
    ),
    annotation: 'I love testing video game interfaces… playing them, not so much, I lose all the time 😅',
    photoSourire: 'Camélia smiling in front of a fence covered in bougainvillea',
    photoBoude: 'Camélia pouting, cheek in her hand, in front of the same bougainvillea',
    photoBouton: 'Change my mood in the photo',
    formations: 'My education',
    experiences: 'My work experience',
    outils: 'My tools & software',
    contactTitre: 'Shall we talk?',
    contactIntro: "Available for a fixed-term job in Nouméa from March to July 2027. An opportunity, a question, a project? Write to me, I'll be happy to reply.",
    reseaux: 'My social networks',
    cvTitre: 'My CV',
    cvBouton: 'Download my CV (PDF)',
    ecrire: 'Email me',
  },
};
