// Fiche projet Aïma. Chaque section est un composant de src/components/projet/ :
// cette page ne contient que le contenu.
import ProjectLayout from '../../../../components/projet/ProjectLayout';
import CaseHero from '../../../../components/projet/CaseHero';
import Contexte from '../../../../components/projet/Contexte';
import EnBref from '../../../../components/projet/EnBref';
import Questions from '../../../../components/projet/Questions';
import Demarche from '../../../../components/projet/Demarche';
import Apport from '../../../../components/projet/Apport';
import Galerie from '../../../../components/projet/Galerie';
import Liens from '../../../../components/projet/Liens';

const img = '/images/projets/aima';
const figma = {
  designSystem: 'https://www.figma.com/design/Yjc8sSNqHNsmWr33Cmg9qt/SAE-501---BloodShare---DesignSystem?node-id=0-1',
  arborescence: 'https://www.figma.com/board/2abX7caT6PqLIyTfEjXGdZ/SAE-501---Blood-Share-arborescence?node-id=0-1',
};
const demo = 'https://aima-nc.netlify.app';
const github = 'https://github.com/ahyolia/bloodshare';

export const metadata = {
  title: "Aïma, l'appli du don du sang — Camélia Amin Handoyo",
  description: "Aïma, application gamifiée de fidélisation des donneurs de sang pour l'ADSB-NC (React Native, Laravel, Filament).",
};

export default function Page() {
  return (
    <ProjectLayout slug="aima">
      <CaseHero
        slug="aima"
        eyebrow="Appli mobile"
        titre="Aïma, l'appli qui fidélise les donneurs de sang"
        accroche="Chaque don débloque une carte-souvenir à collectionner. Entre deux dons, des quiz et des défis gardent le lien avec l'association."
        couleur="#FFE4E0"
        liens={[
          { href: demo, label: 'Tester la démo web' },
          { href: github, label: 'Code sur GitHub' },
        ]}
      >
        <div className="phone-duo" data-depth="0.4">
          <div className="phone"><img src={`${img}/screens_app/aima_screen.webp`} alt="Accueil d'Aïma : alerte de stock critique, réserves de sang par groupe et actualités" width="302" height="650" /></div>
          <div className="phone"><img src={`${img}/screens_app/aima_screen2.webp`} alt="Profil d'Aïma : avatar, niveau Curieux, nombre de dons, points et badges" width="300" height="654" /></div>
        </div>
        <img className="floaty floaty--card" src={`${img}/cards/mois-01.webp`} alt="" width="900" height="1273" data-depth="1.4" style={{ "--x": "0%", "--y": "6%", "--r": "-14deg", "--size": "5.5rem" }} />
        <img className="floaty floaty--icon" src={`${img}/branding/aima-icone-aubergine@2x.png`} alt="" width="240" height="240" data-depth="1.2" style={{ "--x": "80%", "--y": "2%", "--r": "8deg", "--size": "4.5rem", "--delay": "-4s" }} />
        <img className="floaty floaty--label" src={`${img}/branding/aima-logo-couleur@2x.png`} alt="" width="1520" height="476" data-depth="1.8" style={{ "--x": "-2%", "--y": "70%", "--r": "-6deg", "--size": "9rem", "--delay": "-2s" }} />
        <span className="floaty sticker" data-depth="2" style={{ "--x": "68%", "--y": "84%", "--r": "-8deg", "--size": "auto", "--delay": "-1s" }}>Nouvelle-Calédonie</span>
      </CaseHero>

      <EnBref
        points={[
          { label: "Le besoin", texte: "Donner envie de faire un premier don de sang à l'ADSB-NC, puis de revenir." },
          { label: "Mon rôle", texte: "Dev full-stack et refonte UI/UX, en binôme avec Geneviève Mekenese, dans une équipe de quatre." },
          { label: "Le résultat", texte: "Aïma, une appli mobile (PWA) reliée à une API Laravel et à un backoffice. La V1 est en relecture.", resultat: true },
          { label: "Outils et durée", texte: "React Native (Expo), Laravel 12, Filament, PostgreSQL, Docker, Figma. De février à octobre 2026." },
        ]}
      />

      <Contexte
        outils={[
          { nom: 'React Native', icone: '/images/tools/react.svg' },
          { nom: 'Laravel', icone: '/images/tools/laravel.svg' },
          { nom: 'PHP', icone: '/images/tools/php.svg' },
          { nom: 'PostgreSQL', icone: '/images/tools/postgresql.svg' },
          { nom: 'Docker', icone: '/images/tools/docker.svg' },
          { nom: 'Dokploy', icone: '/images/tools/dokploy-noir.svg' },
          { nom: 'Git', icone: '/images/tools/git.svg' },
        ]}
        sommaire={[
          { href: '#demarche', label: "La démarche" },
          { href: '#role', label: "Mon apport" },
          { href: '#galerie', label: "Images" },
          { href: '#liens', label: "Liens" },
        ]}
      >
        <p>Pendant notre troisième année de BUT MMI, on a travaillé avec l'<b>ADSB-NC</b>, l'<b>Association des Donneurs de Sang de Nouvelle-Calédonie</b>. Dans notre équipe de quatre, Geneviève Mekenese et moi étions au <b>développement</b>, tandis qu'Emmy Vergé et Hugo Galy s'occupaient de la <b>stratégie de communication</b>.</p>
        <p>Ensemble, on a imaginé <b>Aïma</b>, une <b>appli mobile</b> qu'on peut aussi installer depuis le navigateur (PWA). Elle est reliée à une <b>API Laravel</b> et à un <b>backoffice</b>, pour que l'association gère ses contenus en autonomie. Les Strat' UX ont rédigé les contenus, cadré le juridique et illustré les cartes, et notre binôme a <b>conçu le fonctionnement de l'appli</b> avant de la développer.</p>
        <p>On voulait donner envie de faire un <b>premier don</b>, puis de <b>revenir</b>. Plutôt que des points, on récompense les donneurs avec <span className="hl">des cartes souvenirs à collectionner</span>, et on prend soin de leurs <b>données de santé</b>.</p>
      </Contexte>

      <Questions
        questions={[
          {
            question: 'Comment récompenser un don sans en faire un achat ?',
            reponse: "L'association ne voulait pas qu'un don rapporte des points, comme une carte de fidélité. On a donc séparé les deux. Les points viennent des quiz, du parrainage et des défis, tandis qu'un don débloque la carte-souvenir du mois.",
          },
          {
            question: "Comment éviter l'effet « jeu d'argent » ?",
            reponse: "On a écarté les boosters et les cartes rares. Chaque récompense correspond à une action précise, comme un don, un quiz ou un défi. Rien ne dépend du hasard.",
          },
          {
            question: 'Comment protéger des données de santé ?',
            reponse: "Savoir qu'une personne donne son sang, c'est déjà une donnée de santé. On a retiré le groupe sanguin de l'inscription et le don est validé par un QR code anonyme. Le questionnaire d'éligibilité (15 questions) tourne entièrement sur le téléphone, donc aucune réponse ne part sur le réseau.",
          },
          {
            question: "Comment réinitialiser un mot de passe sans serveur d'e-mails ?",
            reponse: "Mettre en place l'envoi automatique d'e-mails ne tenait pas dans nos délais. J'ai donc conçu une alternative sûre. L'association génère un mot de passe temporaire depuis le backoffice, puis l'appli oblige la personne à en choisir un nouveau dès sa connexion suivante. Le parcours est couvert par des tests automatisés.",
          },
        ]}
      />

      <Demarche
        etapes={[
          {
            titre: 'Cahier des charges et gestion de projet',
            texte: "On a commencé par rédiger le cahier des charges et modéliser la gamification. Toute la gestion de projet se passait dans ClickUp, avec des tickets écrits en user stories. Quand le planning a glissé, on a recentré le backlog sur une V1 solide et reporté le reste en V2. Chaque premier mardi du mois, on présentait l'avancement à l'association.",
            image: { src: `${img}/demarche/cdc.webp`, alt: "Espace ClickUp du projet : le cahier des charges technique d'Aïma et les dossiers de documentation, de user stories et de tickets", width: 1534, height: 746 },
          },
          {
            titre: 'Wireframes et maquettes',
            texte: "On a construit l'arborescence de l'appli, puis les wireframes et les maquettes, avec un design system commun sur Figma.",
            image: { src: `${img}/demarche/maquettes.webp`, alt: "Fichier Figma du projet : wireframes des écrans Accueil, Don, Quiz et Cartes, avec l'arborescence de chaque partie", width: 1534, height: 824 },
            liens: [
              { href: figma.arborescence, label: 'Arborescence' },
              { href: figma.designSystem, label: 'Design system et maquettes' },
            ],
          },
          {
            titre: 'Backoffice et API',
            texte: "J'ai écrit le contrat d'API, puis développé l'API Laravel 12 (30 routes sécurisées) en rangeant les règles métier (parrainage, niveaux, badges, défis) dans des services dédiés. Le backoffice Filament permet à l'association de tout gérer seule. Après une étude comparative d'hébergement, j'ai déployé le backoffice sur un VPS avec Dokploy, puis sur un Raspberry Pi pour le forum de l'IUT.",
            image: { src: `${img}/demarche/backoffice.webp`, alt: 'Tableau de bord du backoffice Aïma : utilisateurs, dons du mois, nouveaux inscrits et défi du mois, avec les menus Administration, Opérations, Communication et Gamification', width: 1534, height: 742 },
          },
          {
            titre: 'Intégration UI/UX et mise en ligne',
            texte: "On a intégré les contenus et les illustrations, et j'ai repris l'UI/UX de plusieurs écrans. J'ai branché le scanner de QR code, les notifications push et le questionnaire d'éligibilité, puis transformé l'appli en PWA, installable sans passer par les stores et hébergée sur Netlify. Pour la qualité, chaque fonctionnalité passait par une pull request relue et des tests automatisés (Jest, PHPUnit).",
            image: { src: `${img}/demarche/integration_front.webp`, alt: "Écran Quiz d'Aïma intégré, testé au format iPhone dans les outils de développement du navigateur", width: 1534, height: 744 },
            liens: [{ href: demo, label: "Voir l'appli en ligne" }],
          },
        ]}
      />

      <Apport
        casquettes={[
          {
            titre: 'Cadrage et gestion',
            texte: 'Organiser le travail et faire les bons arbitrages.',
            competences: ["Contrat d'API", 'Backlog ClickUp', 'Découpage V1 / V2', "Étude d'hébergement", 'Mot de passe temporaire'],
          },
          {
            titre: 'Dev full-stack',
            texte: "De la base de données jusqu'à la mise en ligne.",
            competences: ['API Laravel 12', 'Services métier', 'Backoffice Filament', 'Scan QR code', 'Notifications push', 'Éligibilité 100 % locale', 'PWA (Expo)', 'Tests PHPUnit et Jest', 'Docker + Dokploy'],
          },
          {
            titre: 'Refonte UI/UX',
            texte: 'Des écrans plus clairs et une appli qui parle comme ses utilisateurs.',
            competences: ['Écrans Profil, Don, Quiz, Cartes', "Composants d'authentification", 'Révélation animée des cartes', 'Identité Aïma dans le backoffice', 'Ton tutoyé et bienveillant'],
          },
        ]}
      />

      <Galerie
        titre="L'appli et ses supports"
        intro="Voici les écrans de l'appli, son identité visuelle et les supports imprimés remis aux donneurs lors du Forum des projets tutorés de l'IUT de la Nouvelle-Calédonie."
        filtres={[
          { id: 'appli', label: 'Appli' },
          { id: 'com', label: 'Com' },
          { id: 'identite', label: 'Identité' },
          { id: 'terrain', label: 'Sur le terrain' },
        ]}
        items={[
          {
            cat: 'appli',
            legende: "L'appli sur téléphone",
            images: [{ src: `${img}/screens_app/mockups-aima.webp`, alt: "Aïma ouverte sur l'écran d'accueil, sur un téléphone posé contre un ordinateur portable", width: 1080, height: 721 }],
          },
          {
            cat: 'terrain',
            legende: "Journée de sensibilisation à l'Agora de l'UNC, pendant le mois de la santé mentale et du bien-être étudiant",
            images: [{ src: `${img}/terrain/stand-adsb.webp`, alt: "Camélia, souriante, tient une poche de sang au stand de l'ADSB-NC, lors d'une journée de sensibilisation à l'Agora de l'Université de la Nouvelle-Calédonie", width: 900, height: 1125 }],
          },
          {
            cat: 'identite',
            variante: 'logo',
            legende: 'Logo · couleur / inversé',
            images: [
              { src: `${img}/branding/aima-logo-couleur@2x.png`, alt: 'Logo Aïma en couleur', width: 1520, height: 476 },
              { src: `${img}/branding/aima-logo-inverse@2x.png`, alt: 'Logo Aïma en version inversée, sur fond aubergine', width: 1520, height: 476, fond: '#3F2430' },
            ],
          },
          {
            cat: 'com',
            legende: 'Carte de visite · recto / verso',
            images: [
              { src: `${img}/com/businesscard_recto.webp`, alt: 'Carte de visite Aïma, recto illustré', width: 1080, height: 756 },
              { src: `${img}/com/businesscard_verso.webp`, alt: "Carte de visite Aïma, verso avec les contacts du Centre du don du sang et de l'ADSB-NC", width: 1080, height: 756 },
            ],
          },
          {
            cat: 'com',
            legende: "Carte d'accès au compte · recto / verso",
            images: [
              { src: `${img}/com/accountcard_recto.webp`, alt: "Carte d'accès au compte, recto illustré", width: 1080, height: 717 },
              { src: `${img}/com/accountcard_verso.webp`, alt: "Carte d'accès au compte, verso avec le QR code et l'identifiant du donneur", width: 1080, height: 720 },
            ],
          },
          {
            cat: 'identite',
            variante: 'icon',
            legende: "Icône d'appli · aubergine / crème",
            images: [
              { src: `${img}/branding/aima-icone-aubergine@2x.png`, alt: "Icône de l'appli Aïma, version aubergine", width: 240, height: 240 },
              { src: `${img}/branding/aima-icone-creme.png`, alt: "Icône de l'appli Aïma, version crème", width: 1024, height: 1024, fond: '#3F2430' },
            ],
          },
        ]}
      />

      <Liens
        liens={[
          { href: demo, label: 'Démo web' },
          { href: github, label: 'GitHub' },
          { href: figma.designSystem, label: 'Design system Figma' },
          { href: figma.arborescence, label: 'Arborescence Figma' },
        ]}
      />
    </ProjectLayout>
  );
}
