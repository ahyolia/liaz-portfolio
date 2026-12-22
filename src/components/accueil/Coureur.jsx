// Mon lapin qui court en bas de l'écran pendant le scroll : sa position montre
// où on en est dans la page, il fait un bond à chaque élan et se retourne quand
// on remonte. Au clic, il saute. Il disparaît quand le pied de page (et son
// lapin à lui) arrive. Logique : initCoureur dans src/main.js ; styles :
// .coureur dans src/styles/accueil.css.
import { TEXTES } from './textes';

export default function Coureur({ lang = 'fr' }) {
  return (
    <div className="coureur" data-coureur="">
      <button type="button" className="coureur__lapin" data-coureur-lapin="" aria-label={TEXTES[lang].coureur}>
        <span className="lapin lapin--grain" aria-hidden="true"></span>
      </button>
    </div>
  );
}
