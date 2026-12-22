// Page 404 (out/404.html, servie par Netlify pour toute adresse inconnue).
// Commune aux deux langues : le texte anglais s'affiche quand l'adresse commence
// par /en/ (petit script ci-dessous). Mon ancien lapin, perdu lui aussi :
// au clic il saute et passe de sa version nette à sa version granuleuse
// (initLapin404 dans src/main.js, styles : .p404 dans src/styles/effets.css).
import Squelette from '../components/Squelette';

export const metadata = {
  title: 'Page introuvable — Camélia Amin Handoyo',
  robots: { index: false },
};

const TEXTES = {
  fr: {
    titre: "Cette page n'existe pas",
    texte: "L'adresse est peut-être mal écrite, ou la page a changé de place.",
    accueil: "Retour à l'accueil", accueilHref: '/',
    projets: 'Voir les projets', projetsHref: '/projets/',
    lapin: 'Faire sauter le lapin',
  },
  en: {
    titre: "This page doesn't exist",
    texte: 'The address may be mistyped, or the page has moved.',
    accueil: 'Back to home', accueilHref: '/en/',
    projets: 'See my projects', projetsHref: '/en/projets/',
    lapin: 'Make the bunny jump',
  },
};

export default function GlobalNotFound() {
  return (
    <Squelette lang="fr">
      <main id="contenu" className="p404">
        <script dangerouslySetInnerHTML={{ __html: "if(/^\\/en(\\/|$)/.test(location.pathname)){document.documentElement.lang='en';document.documentElement.classList.add('p404-en')}" }} />
        <div className="container p404__grille">
          <button type="button" className="p404__lapin" data-lapin-404="">
            <span className="lapin" data-tete="ancien" aria-hidden="true"></span>
            <span className="visually-hidden p404--fr">{TEXTES.fr.lapin}</span>
            <span className="visually-hidden p404--en">{TEXTES.en.lapin}</span>
          </button>
          {['fr', 'en'].map((l) => (
            <div key={l} className={`p404__texte p404--${l}`}>
              <p className="p404__code" aria-hidden="true">404</p>
              <h1 className="p404__titre">{TEXTES[l].titre}</h1>
              <p className="lead">{TEXTES[l].texte}</p>
              <p className="cluster p404__actions">
                <a className="btn" href={TEXTES[l].accueilHref}>{TEXTES[l].accueil}</a>
                <a className="btn btn--ghost" href={TEXTES[l].projetsHref}>{TEXTES[l].projets}</a>
              </p>
            </div>
          ))}
        </div>
      </main>
    </Squelette>
  );
}
