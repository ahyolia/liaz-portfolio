// Formations (page À propos) : une ligne par diplôme, de la plus récente à la
// plus ancienne. Années à gauche, diplôme, établissement, parcours, matières
// et statut (Obtenu…). Données : src/data/formations.js ; styles : .diplomes
// dans src/styles/apropos.css.

export default function Formations({ formations }) {
  return (
    <ol className="diplomes list-reset">
      {formations.map((f) => (
        <li key={f.diplome} className="diplome reveal">
          <p className="diplome__annees">{f.annees}</p>
          <div className="diplome__corps">
            <h3 className="diplome__titre">{f.diplome}</h3>
            <p className="diplome__lieu">{f.etablissement}</p>
            {f.parcours && <p className="diplome__parcours">{f.parcours}</p>}
            <p className="diplome__matieres">{f.matieres.join(' · ')}</p>
          </div>
          <p className="diplome__statut">{f.statut}</p>
        </li>
      ))}
    </ol>
  );
}
