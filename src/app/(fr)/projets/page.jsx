import ProjectGrid from '../../../components/ProjectGrid';
import ContactBand from '../../../components/ContactBand';
import Coureur from '../../../components/accueil/Coureur';

export const metadata = {
  title: "Projets — Camélia Amin Handoyo",
  description: "Sélection de projets en développement web, UI/UX design et création visuelle de Camélia Amin Handoyo.",
};

export default function Page() {
  return (
    <main id="contenu">
      <section className="section" aria-labelledby="titre-page">
        <div className="container stack" style={{ "--flow": "var(--space-l)" }}>
          <header className="stack">
            <h1 id="titre-page" className="titre-page">Projets</h1>
            <p className="lead">Bienvenue ! Vous trouverez ici mes projets en développement, design et création visuelle, menés en formation, en concours ou en personnel. Bonne découverte !</p>
          </header>

          {/* Une carte par projet, filtrables par domaine : la liste est dans src/data/projets.js */}
          <ProjectGrid />
        </div>
      </section>
      <ContactBand lang="fr" />
      <Coureur lang="fr" />
    </main>
  );
}
