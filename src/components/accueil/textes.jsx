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
    photoAlt: "Camélia, souriante, fait un cœur avec ses mains à côté d'une rose géante",
    presentation: (
      <>
        Diplômée d'un <strong>BUT MMI</strong>, je termine une année d'<strong>alternance chez Offratel (Lagoon)</strong>,
        où je code et je dessine des interfaces. Ce que je préfère, c'est échanger avec les personnes pour qui je travaille
        et comprendre leur besoin, pour que ce que je construis leur serve <strong>vraiment</strong>.
        Le reste du temps, je lis des mangas, j'enchaîne les dramas et je teste toutes les interfaces que je croise.
      </>
    ),
    recherche: <>Et si vous cherchez quelqu'un à <strong>Nouméa de mars à juillet 2027</strong>, je suis disponible en CDD !</>,
    plusSurMoi: 'En savoir plus sur moi',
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
    photoAlt: 'Camélia, smiling, making a heart with her hands next to a giant rose',
    presentation: (
      <>
        A <strong>BUT MMI</strong> graduate, I'm finishing a year of <strong>work-study at Offratel (Lagoon)</strong>,
        where I code and design interfaces. What I enjoy most is talking with the people I work for and understanding
        what they need, so that what I build <strong>actually</strong> helps them.
        The rest of the time, I read manga, binge dramas and test every interface I come across.
      </>
    ),
    recherche: <>And if you're looking for someone in <strong>Nouméa from March to July 2027</strong>, I'm available for a fixed-term job!</>,
    plusSurMoi: 'More about me',
    contact: 'Contact me',
    outils: 'My tools and software',
    unePrec: 'Previous project',
    uneSuiv: 'Next project',
  },
};
