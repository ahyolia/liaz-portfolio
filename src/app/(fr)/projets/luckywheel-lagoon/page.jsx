// Fiche projet : refonte de la roue de la chance Lagoon pour la Foire du Pacifique,
// pendant mon stage de BUT MMI 2 chez OFFRATEL Lagoon (2025). Visuels : l'ancienne
// roue et les écrans de la nouvelle (maquettes Figma).
import ProjectLayout from '../../../../components/projet/ProjectLayout';
import HeroEcran from '../../../../components/projet/HeroEcran';
import Contexte from '../../../../components/projet/Contexte';
import EnBref from '../../../../components/projet/EnBref';
import Demarche from '../../../../components/projet/Demarche';
import Apport from '../../../../components/projet/Apport';
import Galerie from '../../../../components/projet/Galerie';
import Liens from '../../../../components/projet/Liens';

const img = '/images/projets/luckywheel-lagoon';
const figma = 'https://www.figma.com/design/vb7YuVog7lIFdx1NNIS32A/Lagoon---Lucky-wheel?node-id=0-1';
const ecran = { width: 1364, height: 922 };

export const metadata = {
  title: 'La Grande Roue Lagoon, un jeu pour la Foire du Pacifique — Camélia Amin Handoyo',
  description:
    "Refonte de la roue de la chance de Lagoon pour la Foire du Pacifique, des maquettes Figma à l'intégration en Nuxt avec du son et des animations, pendant mon stage chez OFFRATEL Lagoon.",
};

export default function Page() {
  return (
    <ProjectLayout slug="luckywheel-lagoon">
      <HeroEcran
        slug="luckywheel-lagoon"
        eyebrow="Jeu interactif · stage"
        titre="La Grande Roue Lagoon, plus moderne et plus fun"
        accroche="Pour le stand Lagoon de la Foire du Pacifique, j'ai repensé la roue de la chance sur Figma, puis je l'ai intégrée en Nuxt, avec du son et des animations."
        liens={[{ href: figma, label: 'Voir les maquettes Figma' }]}
        captures={[
          { src: `${img}/ecran-accueil.webp`, alt: "L'écran d'accueil : « Lagoon présente La Grande Roue Lagoon » et un bouton Je joue", width: 1364, height: 922 },
          { src: `${img}/roue.webp`, alt: 'La nouvelle roue : lots illustrés, cercle orange et bouton Jouer au centre', width: 1364, height: 922 },
          { src: `${img}/ecran-victoire.webp`, alt: "L'écran de victoire : « Bravo !! Vous avez gagné un poisson anti-stress », entouré de poissons-clowns, et un bouton Rejouer", width: 1364, height: 922 },
        ]}
        stickers={[
          { texte: 'Foire du Pacifique', couleur: 'lilas', x: '-4%', y: '0', r: '-6deg' },
          { texte: '119 participants', couleur: 'pervenche', x: '62%', y: '86%', r: '5deg' },
        ]}
      />

      <EnBref
        points={[
          { label: "Le besoin", texte: "Moderniser la roue de la chance du stand Lagoon à la Foire du Pacifique, et la rendre plus fun." },
          { label: "Mon rôle", texte: "UI design et intégration front, pendant mon stage de 2e année chez OFFRATEL Lagoon." },
          { label: "Le résultat", texte: "À la Foire du Pacifique 2025, la roue a attiré 119 participants et apporté 35 prospects à Lagoon.", resultat: true },
          { label: "Outils et durée", texte: "Figma, Nuxt (Vue.js). De septembre à novembre 2025." },
        ]}
      />

      <Contexte
        outils={[
          { nom: 'Figma', icone: '/images/tools/figma.svg' },
          { nom: 'Vue.js', icone: '/images/tools/vuejs.svg' },
        ]}
        sommaire={[
          { href: '#demarche', label: "La démarche" },
          { href: '#role', label: "Mon apport" },
          { href: '#galerie', label: "Images" },
          { href: '#liens', label: "Liens" },
        ]}
      >
        <p>À la <b>Foire du Pacifique, le stand Lagoon</b> propose aux visiteurs de tenter leur chance sur une roue pour gagner un stylo, un paréo, un chapeau, un ballon de plage, un poisson anti-stress… ou un mois d'abonnement.</p>
        <p>C'était ma deuxième mission pendant mon stage de 2<sup>e</sup> année de BUT MMI chez <b>OFFRATEL Lagoon</b>. On m'a confié la <b>refonte de la roue</b>, avec pour objectif de <span className="hl">la moderniser et la rendre plus fun</span>.</p>
        <p>J'ai dessiné la nouvelle roue et ses écrans sur <b>Figma</b>, puis je l'ai intégrée en <b>Nuxt</b>, en ajoutant du <b>son</b> et des <b>éléments animés</b> à l'interface.</p>
        <p>À la Foire du Pacifique 2025, la roue a attiré <strong>119 participants</strong> sur le stand et permis de recueillir <strong>35 prospects</strong> pour Lagoon.</p>
      </Contexte>

      <Demarche
        etapes={[
          {
            titre: "L'ancienne roue",
            texte: "La roue d'origine faisait le travail, mais restait très simple, avec des parts bleues et blanches avec des emojis, un fond gris et un petit bouton « Jouer » sous la roue.",
            image: { src: `${img}/ancienne-roue.webp`, alt: "L'ancienne roue Lagoon : parts bleues et blanches avec des emojis, sur fond gris, et un bouton Jouer en dessous", width: 751, height: 529 },
          },
          {
            titre: 'La nouvelle roue sur Figma',
            texte: "J'ai redessiné la roue dans l'univers de Lagoon, avec un fond bleu plein de bulles et de poissons-clowns, une roue cerclée d'orange, un picto et un nom pour chaque lot, et le bouton « Jouer » au centre de la roue. Les logos Lagoon et Foire du Pacifique signent l'écran.",
            image: { src: `${img}/roue.webp`, alt: 'La nouvelle roue : lots illustrés, cercle orange et bouton Jouer au centre', ...ecran },
            liens: [{ href: figma, label: 'Voir les maquettes Figma' }],
          },
          {
            titre: 'Le parcours de jeu',
            texte: "J'ai ajouté un écran d'accueil, « La Grande Roue Lagoon », avec un bouton « Je joue », et un écran de résultat qui annonce le lot gagné, avec un bouton pour rejouer.",
            images: [
              { src: `${img}/ecran-accueil.webp`, alt: "L'écran d'accueil : « Lagoon présente La Grande Roue Lagoon » et un bouton Je joue", ...ecran },
              { src: `${img}/ecran-victoire.webp`, alt: "L'écran de victoire : « Bravo !! Vous avez gagné un poisson anti-stress », entouré de poissons-clowns, et un bouton Rejouer", ...ecran },
            ],
          },
          {
            titre: "L'intégration en Nuxt",
            texte: "J'ai ensuite intégré la roue en Nuxt. Pour la rendre plus vivante, j'y ai ajouté du son et des éléments animés. Résultat à la Foire du Pacifique 2025 : 119 participants et 35 prospects.",
            image: { src: `${img}/roue.webp`, alt: 'La nouvelle roue Lagoon, prête à tourner', ...ecran },
          },
        ]}
      />

      <Apport
        casquettes={[
          {
            titre: 'UI design',
            texte: 'Un jeu de stand plus moderne et plus fun, dans l’univers de Lagoon.',
            competences: ['Maquettes Figma', 'Pictos des lots', 'Parcours de jeu'],
          },
          {
            titre: 'Dev front',
            texte: 'Une roue intégrée et animée, prête pour la foire.',
            competences: ['Nuxt (Vue.js)', 'Animations', 'Son'],
          },
        ]}
      />

      <Galerie
        titre="La roue en images"
        intro="La roue avant / après (survolez pour comparer) et les écrans du parcours de jeu."
        filtres={[
          { id: 'avant-apres', label: 'Avant / après' },
          { id: 'ecrans', label: 'Écrans' },
        ]}
        items={[
          {
            cat: 'avant-apres',
            legende: 'La roue · après / avant',
            images: [
              { src: `${img}/roue.webp`, alt: 'La nouvelle roue Lagoon', ...ecran },
              { src: `${img}/ancienne-roue.webp`, alt: "L'ancienne roue Lagoon", width: 751, height: 529 },
            ],
          },
          { cat: 'ecrans', legende: "L'écran d'accueil", images: [{ src: `${img}/ecran-accueil.webp`, alt: "L'écran d'accueil de la Grande Roue Lagoon", ...ecran }] },
          { cat: 'ecrans', legende: 'La roue', images: [{ src: `${img}/roue.webp`, alt: 'La nouvelle roue et ses lots', ...ecran }] },
          { cat: 'ecrans', legende: "L'écran de victoire", images: [{ src: `${img}/ecran-victoire.webp`, alt: "L'écran de victoire avec le lot gagné", ...ecran }] },
        ]}
      />

      <Liens liens={[{ href: figma, label: 'Maquettes Figma' }]} />
    </ProjectLayout>
  );
}
