// Formations (page À propos) : une carte par diplôme, comme les expériences,
// de la plus récente à la plus ancienne. Années à gauche (collées sur grand
// écran), diplôme, établissement, parcours au marqueur beurre, matières, et le
// statut (Diplômée…) en bumper sticker collé sur la carte.
// Données : src/data/formations.js ; styles : .diplomes dans src/styles/apropos.css.

export default function Formations({ formations }) {
  return (
    <ol className="postes diplomes list-reset">
      {formations.map((f, i) => (
        <li key={f.diplome} className="poste">
          <p className="poste__repere">
            <span className="poste__annee diplome__annees">{f.annees}</span>
          </p>
          <article className="poste__carte diplome reveal">
            <h3 className="poste__titre">{f.diplome}</h3>
            <p className="poste__entreprise">{f.etablissement}</p>
            {f.parcours && <p className="diplome__parcours"><span>{f.parcours}</span></p>}
            <p className="diplome__matieres">{f.matieres.join(' · ')}</p>
            <p className={i === 0 ? 'bumper bumper--beurre diplome__statut' : 'bumper bumper--lilas diplome__statut'} data-bumper-colle="">
              <span className="bumper__texte">{f.statut}</span>
            </p>
          </article>
        </li>
      ))}
    </ol>
  );
}
