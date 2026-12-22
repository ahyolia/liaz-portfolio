// Outils & logiciels de la page À propos (components/apropos/APropos.jsx).
// Pour ajouter un outil : une ligne [nom, logo] dans son groupe, avec le logo
// dans public/images/tools/<logo>.svg.

export const outils = [
  {
    id: 'design',
    titre: { fr: 'Design & audiovisuel', en: 'Design & audiovisual' },
    groupes: [
      {
        titre: { fr: 'Design', en: 'Design' },
        items: [['Figma', 'figma'], ['Photoshop', 'photoshop'], ['Illustrator', 'illustrator'], ['InDesign', 'indesign'], ['Canva', 'canva']],
      },
      {
        titre: { fr: 'Vidéo & motion', en: 'Video & motion' },
        items: [['Premiere Pro', 'premierepro'], ['After Effects', 'aftereffects'], ['DaVinci Resolve', 'davinciresolve']],
      },
    ],
  },
  {
    id: 'dev',
    titre: { fr: 'Développement', en: 'Development' },
    groupes: [
      {
        titre: { fr: 'Front', en: 'Front' },
        items: [['HTML', 'html5'], ['CSS', 'css3'], ['Tailwind CSS', 'tailwind'], ['JavaScript', 'javascript'], ['React', 'react'], ['Vue.js', 'vuejs'], ['Angular', 'angular']],
      },
      {
        titre: { fr: 'Back', en: 'Back' },
        items: [['PHP', 'php'], ['Laravel', 'laravel'], ['Symfony', 'symfony'], ['Spring Boot', 'springboot'], ['Node.js', 'nodejs'], ['MySQL', 'mysql'], ['PostgreSQL', 'postgresql'], ['Docker', 'docker']],
      },
      {
        titre: { fr: 'Jeu vidéo', en: 'Video games' },
        items: [['Unity', 'unity']],
      },
      {
        titre: { fr: 'Outils', en: 'Tools' },
        items: [['Git', 'git'], ['VS Code', 'vscode'], ['WordPress', 'wordpress']],
      },
    ],
  },
];
