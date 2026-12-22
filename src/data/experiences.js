// Expériences pros de la page À propos, du plus récent au plus ancien (cartes sous une frise).
//
// annee    : affichée en grand sur la frise ; duree : à côté du type (Alternance · 1 an)
// logo     : logo de l'entreprise, en tête du poste
// outils   : (facultatif) outils du poste, en texte sous l'intitulé
// resume   : (facultatif) une phrase sous l'intitulé du poste
// fiche    : (facultatif) { titre, href } lien « Voir le détail » en bas de la carte
// missions : une ligne par mission { titre, role?, texte, resultat?, image?, declinaisons?, lien? }
//   role     : mon rôle, souligné au marqueur jaune beurre
//   resultat : ce que ça a donné (En ligne, 119 participants…)
//   image    : vignette posée à côté de la mission (clic pour agrandir)
//   image.entiere : true pour un visuel carré, montré en entier (sinon recadré en 16/10)
//   declinaisons : autres visuels de la mission, en petites vignettes sous le texte
//   lien     : fiche projet de la mission

const logoLagoon = { src: '/images/pro/logo_entreprises/logo-lagoon.svg', width: 542, height: 199 };

export const experiences = [
  {
    type: 'Alternance',
    annee: '2026',
    duree: '1 an',
    titre: 'Alternante développeuse front et UI/UX',
    entreprise: 'OFFRATEL Lagoon, pôle numérique',
    lieu: 'BUT MMI 3',
    logo: logoLagoon,
    outils: ['Figma', 'Intégration front', 'Nuxt (Vue.js)'],
    resume: "Je fais les maquettes Figma et l'intégration front de pages des sites de Lagoon, pour les particuliers et pour les entreprises.",
    fiche: { titre: "Voir le détail de l'alternance", href: '/projets/alternance-lagoon' },
    missions: [
      {
        titre: 'La refonte de lagoon.nc',
        role: 'Intégration front · maquette Figma du formulaire',
        texte: "J'ai intégré la refonte des pages Accueil et Offres. J'ai aussi fait la maquette du formulaire « Planifier un appel », pour être rappelé par un conseiller.",
        resultat: 'En ligne',
        image: { src: '/images/pro/lagoon/offres/bento.webp', alt: 'Page Offres de lagoon.nc, bento des 3 bonnes raisons de choisir Lagoon, du quiz et du conseiller', width: 1534, height: 769 },
      },
      {
        titre: 'Les nouvelles pages de Lagoon Business',
        role: 'Maquette Figma · intégration front',
        texte: "J'ai intégré la page Solutions entreprises. J'ai ensuite fait la maquette de la page Business 200, puis je l'ai intégrée.",
        resultat: 'En ligne',
        image: { src: '/images/pro/lagoon_business/business-200.webp', alt: 'Page Business 200 de Lagoon Business, « Business 100 devient Business 200 »', width: 1534, height: 769 },
      },
      {
        titre: "L'espace client Lagoon Business",
        role: 'Maquettes Figma',
        texte: "J'ai fait les maquettes d'un bouton pour contacter son commercial et de la page Filtrage pro, qui permet de choisir les catégories de sites autorisées ou bloquées.",
        image: { src: '/images/pro/lagoon_business/espace-client/filtrage-pro.webp', alt: "Page Filtrage pro de l'espace client Lagoon Business, avec les catégories de sites autorisées ou bloquées", width: 1534, height: 749 },
      },
      {
        titre: 'Tenjity',
        role: 'Développement front · maquette et intégration',
        texte: "J'ai contribué au module d'accessibilité, notamment sur la loupe et le mode sombre, après des tests avec l'association Valentin Haüy. J'ai aussi fait la maquette de la page article de tenjity.com, puis je l'ai intégrée.",
        resultat: 'En ligne',
        image: { src: '/images/projets/tenjity/vignette-module.webp', alt: "Le module d'accessibilité Tenjity et ses réglages", width: 1200, height: 900 },
        lien: { titre: 'Fiche Tenjity', href: '/projets/tenjity' },
      },
    ],
  },
  {
    type: 'Stage',
    annee: '2025',
    duree: '2 mois',
    titre: 'Stagiaire en développement web',
    entreprise: 'OFFRATEL Lagoon, pôle numérique',
    lieu: 'BUT MMI 2',
    logo: logoLagoon,
    outils: ['Figma', 'Nuxt (Vue.js)'],
    missions: [
      {
        titre: 'La Grande Roue Lagoon',
        role: 'UI design · intégration front',
        texte: "J'ai repensé la roue de la chance du stand Lagoon à la Foire du Pacifique sur Figma, puis je l'ai intégrée en Nuxt, avec du son et des animations.",
        resultat: '119 participants et 35 prospects',
        image: { src: '/images/projets/luckywheel-lagoon/roue.webp', alt: 'La nouvelle roue Lagoon, avec les lots illustrés et un bouton Jouer au centre', width: 1364, height: 922 },
        lien: { titre: 'Fiche projet', href: '/projets/luckywheel-lagoon' },
      },
      {
        titre: "L'espace client",
        role: 'UI/UX design · intégration front',
        texte: "J'ai repensé l'espace client sur Figma pour moderniser l'interface et rendre le parcours plus fluide, puis j'ai intégré moi-même le nouveau design.",
        resultat: 'Toujours en production',
        image: { src: '/images/projets/refonte-espaceclient-lagoon/apres-accueil.webp', alt: "Le nouvel accueil de l'espace client Lagoon, avec les cartes Abonnements, Solde restant dû et Demandes", width: 1280, height: 832 },
        lien: { titre: 'Fiche projet', href: '/projets/refonte-espaceclient-lagoon' },
      },
    ],
  },
  {
    type: 'Stage',
    annee: '2024',
    duree: '1 mois',
    titre: 'Stagiaire en communication',
    entreprise: 'Agence Sanitaire et Sociale de Nouvelle-Calédonie (ASSNC)',
    lieu: 'BUT MMI 1',
    logo: { src: '/images/pro/logo_entreprises/logo-assnc.webp', width: 280, height: 99 },
    missions: [
      {
        titre: 'Campagne Nouvel An 2025',
        role: 'Création graphique',
        texte: "J'ai créé les visuels de la campagne.",
        image: { src: '/images/pro/assnc/nouvel-an-vert.webp', alt: "Visuel carré vert de l'ASSNC : « joyeuses fêtes et une belle année en santé ! », 2025 entouré d'une papaye, d'une goyave, d'une carotte et d'une feuille souriantes", width: 833, height: 834, entiere: true },
        declinaisons: [
          { src: '/images/pro/assnc/nouvel-an-bleu.webp', alt: 'Le même visuel carré en version bleu nuit', width: 826, height: 826 },
          { src: '/images/pro/assnc/banniere-verte.webp', alt: 'La bannière verte de la campagne, avec le site et les réseaux de l\'ASSNC', width: 931, height: 236 },
          { src: '/images/pro/assnc/banniere-bleue.webp', alt: 'La bannière en version bleu nuit', width: 931, height: 235 },
        ],
      },
      { titre: 'Réseaux sociaux', texte: "J'ai travaillé à optimiser les stratégies de communication sur les réseaux sociaux." },
      { titre: 'Travail en équipe', texte: "J'ai planifié et réalisé des projets de communication avec l'équipe." },
    ],
  },
];

// Version anglaise (page /en/a-propos/) : mêmes images et liens, textes traduits
const textesEn = [
  {
    type: 'Work-study', duree: '1 year', titre: 'Front-end developer and UI/UX work-study student', entreprise: 'OFFRATEL Lagoon, digital team',
    outils: ['Figma', 'Front-end integration', 'Nuxt (Vue.js)'],
    resume: "I design Figma mockups and build front-end pages for Lagoon's websites, for individuals and for companies.",
    fiche: 'See the work-study in detail',
    missions: [
      { titre: 'The lagoon.nc redesign', role: 'Front-end integration · Figma mockup of the form', texte: 'I integrated the redesigned Home and Offers pages. I also designed the mockup of the “Schedule a call” form, to be called back by an advisor.', resultat: 'Live', alt: 'lagoon.nc Offers page, bento grid with 3 good reasons to choose Lagoon, the quiz and the advisor' },
      { titre: 'New Lagoon Business pages', role: 'Figma mockup · front-end integration', texte: 'I integrated the Business solutions page. Then I designed the mockup of the Business 200 page and integrated it.', resultat: 'Live', alt: 'Lagoon Business Business 200 page, “Business 100 becomes Business 200”' },
      { titre: 'The Lagoon Business customer area', role: 'Figma mockups', texte: 'I designed the mockups of a button to contact your sales rep and of the Pro filtering page, where companies choose which categories of websites are allowed or blocked.', alt: 'Lagoon Business customer area Pro filtering page, with allowed or blocked website categories' },
      { titre: 'Tenjity', role: 'Front-end development · mockup and integration', texte: 'I contributed to the accessibility module, especially the magnifier and dark mode, after tests with the Valentin Haüy association. I also designed the tenjity.com article page and integrated it.', resultat: 'Live', alt: 'The Tenjity accessibility module and its settings', lien: 'Tenjity case study' },
    ],
  },
  {
    type: 'Internship', duree: '2 months', titre: 'Web development intern', entreprise: 'OFFRATEL Lagoon, digital team',
    outils: ['Figma', 'Nuxt (Vue.js)'],
    missions: [
      { titre: 'The Lagoon Big Wheel', role: 'UI design · front-end integration', texte: 'I redesigned the prize wheel of the Lagoon stand at the Foire du Pacifique in Figma, then built it in Nuxt, with sound and animations.', resultat: '119 players and 35 leads', alt: 'The new Lagoon wheel, with illustrated prizes and a Play button in the centre', lien: 'Case study' },
      { titre: 'The customer area', role: 'UI/UX design · front-end integration', texte: 'I redesigned the customer area in Figma to modernise the interface and make the journey smoother, then integrated the new design myself.', resultat: 'Still in production', alt: 'The new Lagoon customer area home, with Subscriptions, Balance due and Requests cards', lien: 'Case study' },
    ],
  },
  {
    type: 'Internship', duree: '1 month', titre: 'Communication intern', entreprise: 'New Caledonia Health and Social Agency (ASSNC)',
    missions: [
      { titre: 'New Year 2025 campaign', role: 'Graphic design', texte: 'I designed the campaign visuals.', alt: 'Green square visual for the ASSNC: “happy holidays and a healthy new year!”, 2025 surrounded by a smiling papaya, guava, carrot and leaf', declinaisons: ['The same square visual in navy blue', 'The green campaign banner, with the ASSNC website and social networks', 'The banner in navy blue'] },
      { titre: 'Social media', texte: 'I worked on optimising the social media communication strategy.' },
      { titre: 'Teamwork', texte: 'I planned and carried out communication projects with the team.' },
    ],
  },
];

const versEn = (href) => (href.startsWith('/projets/') ? `/en${href}` : href);

export const experiencesEn = experiences.map((xp, i) => {
  const en = textesEn[i];
  return {
    ...xp,
    type: en.type,
    duree: en.duree,
    titre: en.titre,
    entreprise: en.entreprise,
    outils: en.outils ?? xp.outils,
    resume: en.resume,
    fiche: xp.fiche && { titre: en.fiche, href: versEn(xp.fiche.href) },
    missions: xp.missions.map((m, j) => {
      const me = en.missions[j];
      return {
        ...m,
        titre: me.titre,
        role: me.role,
        texte: me.texte,
        resultat: me.resultat,
        image: m.image && { ...m.image, alt: me.alt ?? m.image.alt },
        declinaisons: m.declinaisons?.map((d, k) => ({ ...d, alt: me.declinaisons?.[k] ?? d.alt })),
        lien: m.lien && { titre: me.lien ?? m.lien.titre, href: versEn(m.lien.href) },
      };
    }),
  };
});
