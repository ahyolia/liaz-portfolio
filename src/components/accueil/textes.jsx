// Textes de l'accueil, en français et en anglais (src/components/accueil/Accueil.jsx).
// La présentation (presentation, recherche) est celle validée par Camélia : à
// modifier ici seulement.

export const TEXTES = {
  fr: {
    nom: ['Camélia', 'Amin Handoyo'],
    metier: <>Développeuse fullstack, spécialité <strong>front‑end &amp; UI/UX</strong></>,
    voirProjets: 'Voir mes projets',
    cv: 'Télécharger mon CV',
    cvLangue: undefined,
    bumperSignature: 'Fait main par Camélia ©2026',
    coureur: 'Faire sauter le lapin',
    bumpers: [
      { couleur: 'prune', image: 'timbre', alt: 'Un timbre avec ma photo et mon chat',
        texte: <>Disponible de mars à juillet 2027</>, sous: 'CDD · temps plein · Nouméa et Grand Nouméa' },
      { couleur: 'pervenche', image: 'mini-moi-couronne', alt: 'Moi petite, avec une couronne de fleurs',
        texte: <>Je code, conçois des interfaces et crée des visuels</> },
      { couleur: 'beurre', image: 'coq', alt: 'Un coq violet',
        texte: <>Klaxonnez si vous recrutez à Nouméa</> },
    ],

    marquee: [
      { id: 'dev', label: 'Développement web' },
      { id: 'ux', label: 'UI/UX design' },
      { id: '3d', label: '3D interactive' },
      { id: 'video', label: 'Vidéo' },
      { id: 'motion', label: 'Motion design' },
      { id: 'graphisme', label: 'Graphisme' },
    ],

    uneTitre: 'Projets à la une',
    uneTous: 'Voir tous les projets',

    aproposTitre: 'Camélia ?',
    aproposMetier: 'Développeuse fullstack, spécialité front-end & UI/UX',
    photoAlt: "Camélia, souriante, fait un cœur avec ses mains à côté d'une rose géante",
    presentation: (
      <>
        Diplômée d'un <strong>BUT MMI</strong> (parcours Développement web et dispositifs interactifs),
        je termine une année d'<strong>alternance chez Offratel (Lagoon)</strong> en développement front-end et UI/UX.
        Basée à <strong>Nouméa</strong>, je code, conçois des interfaces et crée des visuels.
        J'aime le <strong>contact humain</strong> et échanger avec les personnes pour qui je travaille, pour bien comprendre leur besoin.
        J'ai besoin de savoir que ce que je construis leur sert <strong>vraiment</strong>.
        Fan de mangas et de dramas, je nourris ma curiosité de culture pop.
      </>
    ),
    recherche: (
      <>
        Je recherche un <strong>CDD à Nouméa de mars à juillet 2027</strong>, comme <strong>développeuse web</strong> (front-end ou full-stack)
        ou <strong>designer UI/UX</strong>, avant de partir en métropole pour un <strong>master en création numérique</strong>.
      </>
    ),
    contact: 'Me contacter',
    outils: 'Mes outils et logiciels',
    unePrec: 'Projet précédent',
    uneSuiv: 'Projet suivant',
  },

  en: {
    nom: ['Camélia', 'Amin Handoyo'],
    metier: <>Full-stack developer, focused on <strong>front‑end &amp; UI/UX</strong></>,
    voirProjets: 'See my projects',
    cv: 'Download my CV (in French)',
    cvLangue: 'fr',
    bumperSignature: 'Handmade by Camélia ©2026',
    coureur: 'Make the bunny jump',
    bumpers: [
      { couleur: 'prune', image: 'timbre', alt: 'A stamp with my photo and my cat',
        texte: <>Available from March to July 2027</>, sous: 'Fixed-term · full time · Nouméa and Greater Nouméa' },
      { couleur: 'pervenche', image: 'mini-moi-couronne', alt: 'Little me, wearing a flower crown',
        texte: <>I code, design interfaces and create visuals</> },
      { couleur: 'beurre', image: 'coq', alt: 'A purple rooster',
        texte: <>Honk if you're hiring in Nouméa</> },
    ],

    marquee: [
      { id: 'dev', label: 'Web development' },
      { id: 'ux', label: 'UI/UX design' },
      { id: '3d', label: 'Interactive 3D' },
      { id: 'video', label: 'Video' },
      { id: 'motion', label: 'Motion design' },
      { id: 'graphisme', label: 'Graphic design' },
    ],

    uneTitre: 'Featured projects',
    uneTous: 'See all projects',

    aproposTitre: 'Camélia?',
    aproposMetier: 'Full-stack developer, focused on front-end & UI/UX',
    photoAlt: 'Camélia, smiling, making a heart with her hands next to a giant rose',
    presentation: (
      <>
        A <strong>BUT MMI</strong> graduate (a French bachelor's degree in multimedia and the web, web development and interactive devices track),
        I'm finishing a year of <strong>work-study at Offratel (Lagoon)</strong> in front-end development and UI/UX.
        Based in <strong>Nouméa</strong>, I code, design interfaces and create visuals.
        I enjoy <strong>human contact</strong> and talking with the people I work for, so I can really understand what they need.
        I need to know that what I build <strong>actually</strong> helps them.
        A big fan of manga and dramas, I feed my curiosity with pop culture.
      </>
    ),
    recherche: (
      <>
        I'm looking for a <strong>fixed-term job in Nouméa from March to July 2027</strong>, as a <strong>web developer</strong> (front-end or full-stack)
        or <strong>UI/UX designer</strong>, before moving to mainland France for a <strong>master's in digital creation</strong>.
      </>
    ),
    contact: 'Contact me',
    outils: 'My tools and software',
    unePrec: 'Previous project',
    uneSuiv: 'Next project',
  },
};
