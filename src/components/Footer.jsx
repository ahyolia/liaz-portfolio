// Pied de page, commun à toutes les pages (inclus par components/Squelette.jsx).
// Fond encre avec un bord en vagues, mon lapin à gauche du nom (il saute au
// clic), e-mail, liens des pages, réseaux avec leurs icônes, et une ligne de petites
// mentions comme sur les bumper stickers. Styles : .site-footer
// dans src/styles/base.css.
import { t, chemin } from '../i18n';
import LienLangue from './LienLangue';

const RESEAUX = [
  { href: 'https://www.linkedin.com/in/camelia-amin-handoyo/', label: 'LinkedIn', icone: 'linkedin' },
  { href: 'https://www.instagram.com/caamhy/', label: 'Instagram', icone: 'instagram' },
  { href: 'https://www.behance.net/camhdyo', label: 'Behance', icone: 'behance' },
  { href: 'https://github.com/ahyolia', label: 'GitHub', icone: 'github' },
];

export default function Footer({ lang = 'fr' }) {
  const ui = t(lang);
  const lien = (href) => chemin(lang, href);

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__qui">
          {/* Ma mascotte : au clic elle saute, fait un salto et change de couleur
               (initLapinFooter dans src/main.js) */}
          <button type="button" className="site-footer__lapin" data-lapin-saut="" aria-label={ui.lapinSaut}>
            <span className="lapin lapin--grain" aria-hidden="true"></span>
          </button>
          <div>
            <p className="site-footer__nom">Camélia Amin Handoyo</p>
            <p className="site-footer__metier">{ui.footerMetier}</p>
            <a className="site-footer__mail" href="mailto:camhdyo@gmail.com">camhdyo@gmail.com</a>
          </div>
        </div>

        <nav className="site-footer__colonne" aria-label={ui.piedDePage}>
          <p className="site-footer__titre">{ui.footerPages}</p>
          <ul className="list-reset">
            <li><a href={lien('/')}>{ui.accueil}</a></li>
            <li><a href={lien('/projets/')}>{ui.mesProjets}</a></li>
            <li><a href={lien('/a-propos/')}>{ui.aPropos}</a></li>
            <li><a href="/cv/CV.pdf" download hrefLang="fr">{ui.monCv}</a></li>
          </ul>
        </nav>

        <div className="site-footer__colonne">
          <p className="site-footer__titre">{ui.footerAilleurs}</p>
          <ul className="list-reset social-links">
            {RESEAUX.map((r) => (
              <li key={r.label}>
                <a href={r.href}>
                  <svg className="icon" aria-hidden="true"><use href={`/icons.svg#${r.icone}`}></use></svg>
                  {r.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <ul className="list-reset">
          <li><a href={lien('/mentions-legales/')}>{ui.mentions}</a></li>
          <li><a href={`${lien('/mentions-legales/')}#confidentialite`}>{ui.confidentialite}</a></li>
          <li><LienLangue lang={lang} /></li>
        </ul>
        <p>{ui.footerFait} · ©2026</p>
      </div>
    </footer>
  );
}
