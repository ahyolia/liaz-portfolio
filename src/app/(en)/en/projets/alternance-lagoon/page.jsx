// Lagoon work-study case study, English version (/en/projets/alternance-lagoon/).
// Same structure as src/app/(fr)/projets/alternance-lagoon/page.jsx.
import ProjectLayout from '../../../../../components/projet/ProjectLayout';
import HeroEcran from '../../../../../components/projet/HeroEcran';
import Contexte from '../../../../../components/projet/Contexte';
import EnBref from '../../../../../components/projet/EnBref';
import Realisations from '../../../../../components/projet/Realisations';
import Apport from '../../../../../components/projet/Apport';
import Galerie from '../../../../../components/projet/Galerie';
import Liens from '../../../../../components/projet/Liens';

const lang = 'en';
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
  title: 'Work-study at Lagoon — Camélia Amin Handoyo',
  description:
    "A year of work-study in OFFRATEL Lagoon's digital team. Figma mockups and front-end integration of lagoon.nc and Lagoon Business pages, the Tenjity accessibility module and the acceptance testing of an ERP.",
  alternates: { languages: { fr: '/projets/alternance-lagoon/' } },
};

export default function Page() {
  return (
    <ProjectLayout slug="alternance-lagoon" lang={lang}>
      <HeroEcran
        slug="alternance-lagoon"
        lang={lang}
        eyebrow="Work-study · 2026 → 2027"
        titre="A year of work-study in Lagoon's digital team"
        accroche="At OFFRATEL Lagoon, I designed and built front-end pages for lagoon.nc and Lagoon Business. I also worked on the Tenjity accessibility module and took part in the acceptance testing of a new ERP."
        liens={[
          { href: liens.site, label: 'Visit lagoon.nc' },
          { href: liens.business200, label: 'See the Business 200 page' },
        ]}
        url="lagoon.nc"
        captures={[
          { src: `${lagoon}/offres/bento.webp`, alt: 'lagoon.nc Offers page, bento grid with 3 good reasons to choose Lagoon, the quiz and the advisor', ...capture },
          { src: `${lagoon}/offres/forfaits.webp`, alt: 'lagoon.nc Offers page, internet plan picker', ...capture },
          { src: `${lagoon}/offres/offres-speciales.webp`, alt: 'lagoon.nc Offers page, special offers', ...capture },
          { src: `${business}/business-200.webp`, alt: 'Lagoon Business Business 200 page', ...capture },
        ]}
        stickers={[
          { texte: 'Live in production', couleur: 'lilas', x: '-4%', y: '0', r: '-6deg' },
          { texte: 'Figma → code', couleur: 'pervenche', x: '62%', y: '86%', r: '5deg' },
        ]}
      />

      {/* The essentials in 30 seconds, then the details for those who want to dig in */}
      <EnBref
        lang={lang}
        points={[
          { label: 'The need', texte: 'Evolve Lagoon’s websites, for individuals (<b>lagoon.nc</b>) and for companies (<b>Lagoon Business</b>).' },
          { label: 'My role', texte: 'Front-end dev and UI/UX. Depending on the page, the Figma mockups, the front-end integration, or both.' },
          { label: 'The result', texte: 'The lagoon.nc Home and Offers pages, Business solutions and Business 200 are live today.', resultat: true },
          { label: 'Tools and duration', texte: 'Figma, front-end integration. 1 year, until February 2027.' },
        ]}
      />

      <Contexte
        lang={lang}
        sommaire={[
          { href: '#realisations', label: 'What I did' },
          { href: '#role', label: 'My contribution' },
          { href: '#galerie', label: 'Pictures' },
          { href: '#liens', label: 'Links' },
        ]}
      >
        <p><b>OFFRATEL Lagoon</b> is a New Caledonian internet provider. After my 2025 internship on the <a href="/en/projets/refonte-espaceclient-lagoon/">customer area</a> and the <a href="/en/projets/luckywheel-lagoon/">Big Wheel</a>, I came back to the <b>digital team</b> for my third-year BUT MMI work-study.</p>
        <p>I worked on Lagoon's websites, <b>lagoon.nc</b> for individuals and <b>Lagoon Business</b> for companies. Depending on the page, I did <span className="hl">the Figma mockups, the front-end integration, or both</span>. These pages are live today.</p>
        <p>Alongside that, I contributed to the <a href="/en/projets/tenjity/"><b>Tenjity</b></a> accessibility module, and I took part in the <b>testing and acceptance of the new So'Bloo ERP</b>, with Skazy and Lagoon's teams.</p>
      </Contexte>

      <Realisations
        lang={lang}
        missions={[
          {
            titre: 'The lagoon.nc redesign',
            role: 'Front-end integration · Figma mockup of the form',
            texte: 'I integrated the redesigned Home and Offers pages of the website. I also designed the mockup of the “Schedule a call” form, to be called back by an advisor.',
            images: [
              { src: `${lagoon}/offres/bento.webp`, alt: 'lagoon.nc Offers page, bento grid with 3 good reasons to choose Lagoon, the quiz and the advisor', ...capture },
              { src: `${lagoon}/offres/formulaire-rappel.webp`, alt: 'Schedule a call form, to be called back by a Lagoon advisor', ...capture },
            ],
            liens: [
              { href: liens.site, label: 'lagoon.nc' },
              { href: liens.figmaSite, label: 'Figma mockup' },
            ],
          },
          {
            titre: 'New Lagoon Business pages',
            role: 'Figma mockup · front-end integration',
            texte: 'For the business website, I integrated the new Business solutions page. Then I designed the mockup of the Business 200 page and integrated it.',
            images: [
              { src: `${business}/business-200.webp`, alt: 'Lagoon Business Business 200 page, “Business 100 becomes Business 200”', ...capture },
              { src: `${business}/solutions-entreprises.webp`, alt: 'Lagoon Business Business solutions page, with the contact form', width: 1534, height: 768 },
            ],
            liens: [
              { href: liens.business200, label: 'Business 200 page' },
              { href: liens.figmaBusiness200, label: 'Business 200 mockup' },
            ],
          },
          {
            titre: 'The Lagoon Business customer area',
            role: 'Figma mockups',
            texte: 'In the business customer area, I designed the mockups of a button to contact your sales rep and of the Pro filtering page, where companies choose which categories of websites are allowed or blocked.',
            images: [
              { src: `${business}/espace-client/filtrage-pro.webp`, alt: 'Lagoon Business customer area Pro filtering page, with allowed or blocked website categories', width: 1534, height: 749 },
              { src: `${business}/espace-client/rappel-commercial.webp`, alt: 'Lagoon Business customer area home, with the Contact your sales rep button at the bottom right', width: 1534, height: 753 },
            ],
            liens: [
              { href: liens.figmaRappel, label: 'Sales callback mockup' },
              { href: liens.figmaFiltrage, label: 'Pro filtering mockup' },
            ],
          },
          {
            titre: 'Tenjity',
            role: 'Front-end development · mockup and integration',
            texte: 'I contributed to the front-end development of the Tenjity accessibility module, after tests with the Valentin Haüy association. I also designed the tenjity.com article page and integrated it.',
            images: [{ src: '/images/projets/tenjity/vignette-module.webp', alt: 'The Tenjity accessibility module and its settings', width: 1200, height: 900 }],
            liens: [{ href: '/en/projets/tenjity/', label: 'See the Tenjity case study' }],
          },
        ]}
      />

      <Apport
        lang={lang}
        casquettes={[
          {
            titre: 'Front-end integration',
            texte: "Pages in production, seen every day by Lagoon's customers.",
            competences: ['Front-end integration', 'Live pages', 'Accessibility'],
          },
          {
            titre: 'UI/UX design',
            texte: 'Figma mockups designed for individuals and businesses alike.',
            competences: ['Figma mockups', 'Forms', 'Customer area'],
          },
          {
            titre: 'Teamwork',
            texte: "A year with the digital team, Lagoon's departments and outside providers.",
            competences: ['ERP acceptance testing', 'Testing', 'Collaboration'],
          },
        ]}
      />

      <Galerie
        lang={lang}
        titre="The work-study in pictures"
        intro="The lagoon.nc and Lagoon Business pages I worked on."
        filtres={[
          { id: 'lagoon', label: 'lagoon.nc' },
          { id: 'business', label: 'Lagoon Business' },
        ]}
        items={[
          { cat: 'lagoon', legende: 'Home: Lagoon Mag', images: [{ src: `${lagoon}/accueil/accueil-mag.webp`, alt: 'lagoon.nc home page, Lagoon Mag section with its article carousel', width: 1534, height: 770 }] },
          { cat: 'lagoon', legende: 'Home: reviews and Lagoon Business', images: [{ src: `${lagoon}/accueil/accueil-avis-business.webp`, alt: 'lagoon.nc home page, customer reviews section and Lagoon Business promotion', width: 1534, height: 769 }] },
          { cat: 'lagoon', legende: 'Offers: special offers', images: [{ src: `${lagoon}/offres/offres-speciales.webp`, alt: 'lagoon.nc Offers page, special offers carousel', ...capture }] },
          { cat: 'lagoon', legende: 'Offers: bento grid', images: [{ src: `${lagoon}/offres/bento.webp`, alt: 'lagoon.nc Offers page, bento grid with 3 good reasons to choose Lagoon, the quiz and the advisor', ...capture }] },
          { cat: 'lagoon', legende: 'Offers: plans', images: [{ src: `${lagoon}/offres/forfaits.webp`, alt: 'lagoon.nc Offers page, internet plan picker with the cart', width: 1534, height: 770 }] },
          { cat: 'lagoon', legende: 'Offers: customer area and Mag', images: [{ src: `${lagoon}/offres/promo-espace-client.webp`, alt: 'lagoon.nc Offers page, customer area promotion and Mag articles', width: 1534, height: 770 }] },
          { cat: 'lagoon', legende: 'Callback form', images: [{ src: `${lagoon}/offres/formulaire-rappel.webp`, alt: 'Schedule a call form, to be called back by a Lagoon advisor', ...capture }] },
          { cat: 'business', legende: 'Business solutions', images: [{ src: `${business}/solutions-entreprises.webp`, alt: 'Lagoon Business Business solutions page, with the contact form', width: 1534, height: 768 }] },
          { cat: 'business', legende: 'Business 200', images: [{ src: `${business}/business-200.webp`, alt: 'Lagoon Business Business 200 page', ...capture }] },
          { cat: 'business', legende: 'Customer area: sales callback', images: [{ src: `${business}/espace-client/rappel-commercial.webp`, alt: 'Lagoon Business customer area home, with the Contact your sales rep button', width: 1534, height: 753 }] },
          { cat: 'business', legende: 'Customer area: pro filtering', images: [{ src: `${business}/espace-client/filtrage-pro.webp`, alt: 'Lagoon Business customer area Pro filtering page', width: 1534, height: 749 }] },
        ]}
      />

      <Liens
        lang={lang}
        liens={[
          { href: liens.site, label: 'lagoon.nc' },
          { href: liens.business200, label: 'Business 200 page' },
          { href: liens.figmaSite, label: 'lagoon.nc mockups' },
          { href: liens.figmaBusiness200, label: 'Business 200 mockup' },
          { href: '/en/projets/tenjity/', label: 'Tenjity case study' },
        ]}
      />
    </ProjectLayout>
  );
}
