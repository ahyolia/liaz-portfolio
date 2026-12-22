// Fiche projet de l'alternance chez OFFRATEL Lagoon (BUT MMI 3, 2026 → février 2027).
// Contenu repris des missions de la page À propos (src/data/experiences.js) et du CV.
import ProjectLayout from '../../../../components/projet/ProjectLayout';
import HeroEcran from '../../../../components/projet/HeroEcran';
import Contexte from '../../../../components/projet/Contexte';
import EnBref from '../../../../components/projet/EnBref';
import Realisations from '../../../../components/projet/Realisations';
import Apport from '../../../../components/projet/Apport';
import Galerie from '../../../../components/projet/Galerie';
import Liens from '../../../../components/projet/Liens';

const lagoon = '/images/pro/lagoon';
const business = '/images/pro/lagoon_business';
const capture = { width: 1534, height: 769 };
const liens = {
  site: 'https://www.lagoon.nc',
  business200: 'https://lagoonbusiness.nc/offre-business-200',
  figmaSite: 'https://www.figma.com/design/ik5EnJmS1K2DBvGKT04VSJ/Lagoon---maquettes?node-id=0-1&t=Zl32VVgQEeR4wWuy-1',
  figmaBusiness200: 'https://www.figma.com/design/jaGt1tQTGMKh9Onhf9iMkD/Lagoon-Business---Offre-200?node-id=0-1&t=U01zUICT7VEwUNNJ-1',
  figmaRappel: 'https://www.figma.com/design/ditByHNFmJGXbUoVGEb2qi/Lagoon---Espace-client?node-id=520-2134&t=AeSFxdu1BaTjd494-1',
  figmaFiltrage: 'https://www.figma.com/design/ditByHNFmJGXbUoVGEb2qi/Lagoon---Espace-client?node-id=631-2544&t=AeSFxdu1BaTjd494-1',
};

export const metadata = {
  title: "Alternance chez Lagoon — Camélia Amin Handoyo",
  description:
    "Un an d'alternance au pôle numérique d'OFFRATEL Lagoon. Maquettes Figma et intégration front de pages de lagoon.nc et de Lagoon Business, module d'accessibilité Tenjity et recette d'un ERP.",
};

export default function Page() {
  return (
    <ProjectLayout slug="alternance-lagoon">
      <HeroEcran
        slug="alternance-lagoon"
        eyebrow="Alternance · 2026 → 2027"
        titre="Un an d'alternance au pôle numérique de Lagoon"
        accroche="Chez OFFRATEL Lagoon, j'ai fait les maquettes et l'intégration front de pages de lagoon.nc et de Lagoon Business. J'ai aussi travaillé sur le module d'accessibilité Tenjity et participé à la recette d'un nouvel ERP."
        liens={[
          { href: liens.site, label: 'Voir lagoon.nc' },
          { href: liens.business200, label: 'Voir la page Business 200' },
        ]}
        url="lagoon.nc"
        captures={[
          { src: `${lagoon}/offres/bento.webp`, alt: 'Page Offres de lagoon.nc, bento des 3 bonnes raisons de choisir Lagoon, du quiz et du conseiller', ...capture },
          { src: `${lagoon}/offres/forfaits.webp`, alt: 'Page Offres de lagoon.nc, les forfaits', ...capture },
          { src: `${lagoon}/offres/offres-speciales.webp`, alt: 'Page Offres de lagoon.nc, les offres spéciales', ...capture },
          { src: `${business}/business-200.webp`, alt: 'Page Business 200 de Lagoon Business', ...capture },
        ]}
        stickers={[
          { texte: 'En production', couleur: 'lilas', x: '-4%', y: '0', r: '-6deg' },
          { texte: 'Figma → intégration', couleur: 'pervenche', x: '58%', y: '86%', r: '5deg' },
        ]}
      />

      {/* L'essentiel en 30 secondes, puis le détail pour ceux qui veulent creuser */}
      <EnBref
        points={[
          { label: 'Le besoin', texte: 'Faire évoluer les sites de Lagoon, pour les particuliers (<b>lagoon.nc</b>) et pour les entreprises (<b>Lagoon Business</b>).' },
          { label: 'Mon rôle', texte: 'Dev front et UI/UX. Selon les pages, les maquettes sur Figma, l’intégration front, ou les deux.' },
          { label: 'Le résultat', texte: 'Les pages Accueil et Offres de lagoon.nc, Solutions entreprises et Business 200 sont en ligne aujourd’hui.', resultat: true },
          { label: 'Outils et durée', texte: 'Figma, intégration front. 1 an, jusqu’en février 2027.' },
        ]}
      />

      <Contexte
        sommaire={[
          { href: '#realisations', label: "Ce que j'ai fait" },
          { href: '#role', label: 'Mon apport' },
          { href: '#galerie', label: 'Images' },
          { href: '#liens', label: 'Liens' },
        ]}
      >
        <p><b>OFFRATEL Lagoon</b> est un fournisseur d'accès internet calédonien. Après mon stage de 2025 sur l'<a href="/projets/refonte-espaceclient-lagoon/">espace client</a> et la <a href="/projets/luckywheel-lagoon/">Grande Roue</a>, je suis revenue au <b>pôle numérique</b> pour mon alternance de 3<sup>e</sup> année de BUT MMI.</p>
        <p>J'ai travaillé sur les sites de Lagoon, pour les particuliers avec <b>lagoon.nc</b> et pour les entreprises avec <b>Lagoon Business</b>. Selon les pages, j'ai fait <span className="hl">les maquettes sur Figma, l'intégration front, ou les deux</span>. Ces pages sont en ligne aujourd'hui.</p>
        <p>En parallèle, j'ai contribué au module d'accessibilité <a href="/projets/tenjity/"><b>Tenjity</b></a>, et j'ai participé aux <b>tests et à la recette du nouvel ERP So'Bloo</b>, avec Skazy et les équipes de Lagoon.</p>
      </Contexte>

      <Realisations
        missions={[
          {
            titre: 'La refonte de lagoon.nc',
            role: 'Intégration front · maquette Figma du formulaire',
            texte: "J'ai intégré la refonte des pages Accueil et Offres du site. J'ai aussi fait la maquette du formulaire « Planifier un appel », pour être rappelé par un conseiller.",
            images: [
              { src: `${lagoon}/offres/bento.webp`, alt: 'Page Offres de lagoon.nc, bento des 3 bonnes raisons de choisir Lagoon, du quiz et du conseiller', ...capture },
              { src: `${lagoon}/offres/formulaire-rappel.webp`, alt: 'Formulaire Planifier un appel, pour être rappelé par un conseiller Lagoon', ...capture },
            ],
            liens: [
              { href: liens.site, label: 'lagoon.nc' },
              { href: liens.figmaSite, label: 'Maquette Figma' },
            ],
          },
          {
            titre: 'Les nouvelles pages de Lagoon Business',
            role: 'Maquette Figma · intégration front',
            texte: "Pour le site entreprises, j'ai intégré la nouvelle page Solutions entreprises. J'ai ensuite fait la maquette de la page Business 200, puis je l'ai intégrée.",
            images: [
              { src: `${business}/business-200.webp`, alt: 'Page Business 200 de Lagoon Business, « Business 100 devient Business 200 »', ...capture },
              { src: `${business}/solutions-entreprises.webp`, alt: "Page Solutions entreprises de Lagoon Business, « 100 % aux côtés des pros », avec le formulaire de contact", width: 1534, height: 768 },
            ],
            liens: [
              { href: liens.business200, label: 'Page Business 200' },
              { href: liens.figmaBusiness200, label: 'Maquette Business 200' },
            ],
          },
          {
            titre: "L'espace client Lagoon Business",
            role: 'Maquettes Figma',
            texte: "Dans l'espace client des entreprises, j'ai fait les maquettes d'un bouton pour contacter son commercial et de la page Filtrage pro, qui permet de choisir les catégories de sites autorisées ou bloquées.",
            images: [
              { src: `${business}/espace-client/filtrage-pro.webp`, alt: "Page Filtrage pro de l'espace client Lagoon Business, avec les catégories de sites autorisées ou bloquées", width: 1534, height: 749 },
              { src: `${business}/espace-client/rappel-commercial.webp`, alt: "Accueil de l'espace client Lagoon Business, avec le bouton Contactez votre commercial en bas à droite", width: 1534, height: 753 },
            ],
            liens: [
              { href: liens.figmaRappel, label: 'Maquette rappel commercial' },
              { href: liens.figmaFiltrage, label: 'Maquette filtrage pro' },
            ],
          },
          {
            titre: 'Tenjity',
            role: 'Développement front · maquette et intégration',
            texte: "J'ai contribué au développement front du module d'accessibilité Tenjity, après des tests avec l'association Valentin Haüy. J'ai aussi fait la maquette de la page article de tenjity.com, puis je l'ai intégrée.",
            images: [{ src: '/images/projets/tenjity/vignette-module.webp', alt: 'Le module d’accessibilité Tenjity et ses réglages', width: 1200, height: 900 }],
            liens: [{ href: '/projets/tenjity/', label: 'Voir la fiche Tenjity' }],
          },
        ]}
      />

      <Apport
        casquettes={[
          {
            titre: 'Intégration front',
            texte: 'Des pages en production, vues chaque jour par les clients de Lagoon.',
            competences: ['Intégration front', 'Pages en production', 'Accessibilité'],
          },
          {
            titre: 'UI/UX design',
            texte: 'Des maquettes Figma pensées pour les particuliers comme pour les pros.',
            competences: ['Maquettes Figma', 'Formulaires', 'Espace client'],
          },
          {
            titre: 'Travail en équipe',
            texte: "Un an avec le pôle numérique, les équipes de Lagoon et des prestataires.",
            competences: ['Recette d’un ERP', 'Tests', 'Collaboration'],
          },
        ]}
      />

      <Galerie
        titre="L'alternance en images"
        intro="Les pages de lagoon.nc et de Lagoon Business sur lesquelles j'ai travaillé."
        filtres={[
          { id: 'lagoon', label: 'lagoon.nc' },
          { id: 'business', label: 'Lagoon Business' },
        ]}
        items={[
          { cat: 'lagoon', legende: 'Accueil : Lagoon Mag', images: [{ src: `${lagoon}/accueil/accueil-mag.webp`, alt: "Page d'accueil de lagoon.nc, section Lagoon Mag avec son carrousel d'articles", width: 1534, height: 770 }] },
          { cat: 'lagoon', legende: 'Accueil : avis et Lagoon Business', images: [{ src: `${lagoon}/accueil/accueil-avis-business.webp`, alt: "Page d'accueil de lagoon.nc, sections Ensemble pour l'avis et promo Lagoon Business", width: 1534, height: 769 }] },
          { cat: 'lagoon', legende: 'Offres : offres spéciales', images: [{ src: `${lagoon}/offres/offres-speciales.webp`, alt: 'Page Offres de lagoon.nc, carrousel des offres spéciales', ...capture }] },
          { cat: 'lagoon', legende: 'Offres : bento', images: [{ src: `${lagoon}/offres/bento.webp`, alt: 'Page Offres de lagoon.nc, bento des 3 bonnes raisons de choisir Lagoon, du quiz et du conseiller', ...capture }] },
          { cat: 'lagoon', legende: 'Offres : forfaits', images: [{ src: `${lagoon}/offres/forfaits.webp`, alt: 'Page Offres de lagoon.nc, choix du forfait internet avec le panier', width: 1534, height: 770 }] },
          { cat: 'lagoon', legende: 'Offres : espace client et Mag', images: [{ src: `${lagoon}/offres/promo-espace-client.webp`, alt: "Page Offres de lagoon.nc, promo de l'espace client et articles du Mag", width: 1534, height: 770 }] },
          { cat: 'lagoon', legende: 'Formulaire de rappel', images: [{ src: `${lagoon}/offres/formulaire-rappel.webp`, alt: 'Formulaire Planifier un appel, pour être rappelé par un conseiller Lagoon', ...capture }] },
          { cat: 'business', legende: 'Solutions entreprises', images: [{ src: `${business}/solutions-entreprises.webp`, alt: "Page Solutions entreprises de Lagoon Business, avec le formulaire de contact", width: 1534, height: 768 }] },
          { cat: 'business', legende: 'Business 200', images: [{ src: `${business}/business-200.webp`, alt: 'Page Business 200 de Lagoon Business', ...capture }] },
          { cat: 'business', legende: 'Espace client : rappel commercial', images: [{ src: `${business}/espace-client/rappel-commercial.webp`, alt: "Accueil de l'espace client Lagoon Business, avec le bouton Contactez votre commercial", width: 1534, height: 753 }] },
          { cat: 'business', legende: 'Espace client : filtrage pro', images: [{ src: `${business}/espace-client/filtrage-pro.webp`, alt: "Page Filtrage pro de l'espace client Lagoon Business", width: 1534, height: 749 }] },
        ]}
      />

      <Liens
        liens={[
          { href: liens.site, label: 'lagoon.nc' },
          { href: liens.business200, label: 'Page Business 200' },
          { href: liens.figmaSite, label: 'Maquettes lagoon.nc' },
          { href: liens.figmaBusiness200, label: 'Maquette Business 200' },
          { href: '/projets/tenjity/', label: 'Fiche Tenjity' },
        ]}
      />
    </ProjectLayout>
  );
}
