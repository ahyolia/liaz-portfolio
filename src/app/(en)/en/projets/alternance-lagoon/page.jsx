// Lagoon work-study case study, English version (/en/projets/alternance-lagoon/).
// Same structure as src/app/(fr)/projets/alternance-lagoon/page.jsx.
import ProjectLayout from '../../../../../components/projet/ProjectLayout';
import CaseHero from '../../../../../components/projet/CaseHero';
import Contexte from '../../../../../components/projet/Contexte';
import Demarche from '../../../../../components/projet/Demarche';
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
      <CaseHero
        slug="alternance-lagoon"
        lang={lang}
        eyebrow="Work-study · 2026 → 2027"
        titre="A year of work-study in Lagoon's digital team"
        accroche="At OFFRATEL Lagoon, I designed and built front-end pages for lagoon.nc and Lagoon Business. I also worked on the Tenjity accessibility module and took part in the acceptance testing of a new ERP."
        couleur="#D7F3F4"
        liens={[
          { href: liens.site, label: 'Visit lagoon.nc' },
          { href: liens.business200, label: 'See the Business 200 page' },
        ]}
      >
        <img src={`${lagoon}/offres/bento.webp`} alt="lagoon.nc Offers page, bento grid with 3 good reasons to choose Lagoon, the quiz and the advisor" {...capture} data-depth="0.4" style={{ width: '92%', borderRadius: '0.75rem', boxShadow: '0 18px 40px -20px rgb(0 0 0 / 0.6)' }} />
        <span className="floaty sticker" data-depth="1.8" style={{ '--x': '-2%', '--y': '6%', '--r': '-8deg', '--size': 'auto' }}>Live in production</span>
        <img className="floaty floaty--card" src={`${business}/business-200.webp`} alt="" width="1534" height="769" data-depth="1.6" style={{ '--x': '70%', '--y': '72%', '--r': '6deg', '--size': '10rem', '--delay': '-3s', border: '4px solid var(--ink)', borderRadius: '0.5rem' }} />
        <span className="floaty sticker sticker--aqua" data-depth="1.4" style={{ '--x': '6%', '--y': '86%', '--r': '5deg', '--size': 'auto', '--delay': '-2s' }}>Figma → code</span>
      </CaseHero>

      <Contexte
        lang={lang}
        outils={[{ nom: 'Figma', icone: '/images/tools/figma.svg' }]}
        fiche={[
          { label: 'Setting', valeur: "BUT MMI 3 work-study, OFFRATEL Lagoon's digital team" },
          { label: 'Duration', valeur: '1 year, until February 2027' },
          { label: 'My role', valeur: 'Front-end dev and UI/UX' },
          { label: 'Tools', valeur: 'Figma, front-end integration' },
        ]}
        statut="Live"
      >
        <p><b>OFFRATEL Lagoon</b> is a New Caledonian internet provider. After my 2025 internship on the <a href="/en/projets/refonte-espaceclient-lagoon/">customer area</a> and the <a href="/en/projets/luckywheel-lagoon/">Big Wheel</a>, I came back to the <b>digital team</b> for my third-year BUT MMI work-study.</p>
        <p>I worked on Lagoon's websites, <b>lagoon.nc</b> for individuals and <b>Lagoon Business</b> for companies. Depending on the page, I did <span className="hl">the Figma mockups, the front-end integration, or both</span>. These pages are live today.</p>
        <p>Alongside that, I contributed to the <a href="/en/projets/tenjity/"><b>Tenjity</b></a> accessibility module, and I took part in the <b>testing and acceptance of the new So'Bloo ERP</b>, with Skazy and Lagoon's teams.</p>
      </Contexte>

      <Demarche
        lang={lang}
        etapes={[
          {
            titre: 'The lagoon.nc redesign',
            texte: 'I integrated the redesigned Home and Offers pages of the website. I also designed the mockup of the “Schedule a call” form, to be called back by an advisor.',
            images: [
              { src: `${lagoon}/accueil/accueil-mag.webp`, alt: 'lagoon.nc home page, Lagoon Mag section with its article carousel', width: 1534, height: 770 },
              { src: `${lagoon}/offres/forfaits.webp`, alt: 'lagoon.nc Offers page, internet plan picker with the cart', width: 1534, height: 770 },
            ],
            liens: [
              { href: liens.site, label: 'lagoon.nc' },
              { href: liens.figmaSite, label: 'Figma mockup' },
            ],
          },
          {
            titre: 'New Lagoon Business pages',
            texte: 'For the business website, I integrated the new Business solutions page. Then I designed the mockup of the Business 200 page and integrated it.',
            images: [
              { src: `${business}/solutions-entreprises.webp`, alt: 'Lagoon Business Business solutions page, with the contact form', width: 1534, height: 768 },
              { src: `${business}/business-200.webp`, alt: 'Lagoon Business Business 200 page, “Business 100 becomes Business 200”', ...capture },
            ],
            liens: [
              { href: liens.business200, label: 'Business 200 page' },
              { href: liens.figmaBusiness200, label: 'Business 200 mockup' },
            ],
          },
          {
            titre: 'The Lagoon Business customer area',
            texte: 'In the business customer area, I designed the mockups of a button to contact your sales rep and of the Pro filtering page, where companies choose which categories of websites are allowed or blocked.',
            images: [
              { src: `${business}/espace-client/rappel-commercial.webp`, alt: 'Lagoon Business customer area home, with the Contact your sales rep button at the bottom right', width: 1534, height: 753 },
              { src: `${business}/espace-client/filtrage-pro.webp`, alt: 'Lagoon Business customer area Pro filtering page, with allowed or blocked website categories', width: 1534, height: 749 },
            ],
            liens: [
              { href: liens.figmaRappel, label: 'Sales callback mockup' },
              { href: liens.figmaFiltrage, label: 'Pro filtering mockup' },
            ],
          },
          {
            titre: 'Tenjity',
            texte: 'I contributed to the front-end development of the Tenjity accessibility module, after tests with the Valentin Haüy association. I also designed the tenjity.com article page and integrated it.',
            image: { src: '/images/projets/tenjity/vignette-module.webp', alt: 'The Tenjity accessibility module and its settings', width: 1200, height: 900 },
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
