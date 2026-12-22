'use client';
// En-tête du site, commun à toutes les pages (inclus par components/Squelette.jsx).
// Composant client : il lit l'URL courante pour marquer le lien actif (aria-current)
// La langue est choisie automatiquement (script dans Squelette.jsx) ; le lien
// vers l'autre langue est dans le pied de page (LienLangue.jsx).
// Au téléphone, les liens passent dans un menu plein écran (bouton « Menu »).
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { t, chemin } from '../i18n';

export default function Header({ lang = 'fr' }) {
  const ui = t(lang);
  const chemin_ = usePathname() ?? '/';
  const accueil = chemin(lang, '/');
  const liens = [
    { href: chemin(lang, '/projets/'), label: ui.projets },
    { href: chemin(lang, '/a-propos/'), label: ui.aPropos },
  ];
  // Actif si on est dans la section (ex. /projets/aima/ active « Projets »)
  const actif = (href) => (chemin_.startsWith(href.replace(/\/$/, '')) ? 'page' : undefined);
  const surAccueil = chemin_ === accueil || chemin_ === accueil.replace(/\/$/, '');

  // Menu du téléphone : bloque le défilement de la page tant qu'il est ouvert
  // (Lenis est mis en pause par src/main.js), se ferme avec Échap ou si l'écran s'élargit
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef(null);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-ouvert', ouvert);
    window.dispatchEvent(new CustomEvent('menu-mobile', { detail: ouvert }));
    if (!ouvert) return;
    const large = window.matchMedia('(min-width: 40rem)');
    const fermer = () => setOuvert(false);
    const echap = (e) => { if (e.key === 'Escape') { fermer(); bouton.current?.focus(); } };
    window.addEventListener('keydown', echap);
    large.addEventListener('change', fermer);
    return () => {
      window.removeEventListener('keydown', echap);
      large.removeEventListener('change', fermer);
    };
  }, [ouvert]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="site-logo" href={accueil} aria-current={surAccueil ? 'page' : undefined}>
          <span className="lapin" aria-hidden="true"></span>liazfolio<svg className="site-logo__mark" aria-hidden="true"><use href="/icons.svg#asterisk"></use></svg>
        </a>
        <nav aria-label={ui.navPrincipale}>
          <ul className="site-nav">
            {liens.map((lien) => (
              <li key={lien.href}><a href={lien.href} aria-current={actif(lien.href)}>{lien.label}</a></li>
            ))}
            <li><a className="site-nav__cta" href={`${chemin(lang, '/a-propos/')}#contact`}>{ui.contact}</a></li>
            <li>
              {/* Sound design : activé / coupé par src/main.js (initSons) */}
              <button type="button" className="site-son" data-son="" aria-pressed="false" aria-label={ui.son} title={ui.activerSon}>
                <svg className="site-son__on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                <svg className="site-son__off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>
            </li>
          </ul>
        </nav>
        <button ref={bouton} type="button" className="site-menu__bouton" aria-expanded={ouvert} aria-controls="menu-mobile" onClick={() => setOuvert(!ouvert)}>
          {ouvert ? ui.fermerMenu : ui.menu}
        </button>
      </div>

      {/* Menu plein écran du téléphone : un rond ivoire s'ouvre depuis le bouton,
          les liens arrivent l'un après l'autre (styles : base.css) */}
      <div id="menu-mobile" className="site-menu" data-ouvert={ouvert ? '' : undefined} inert={!ouvert}
        onClick={(e) => { if (e.target.closest('a')) setOuvert(false); }}>
        <nav aria-label={ui.menu}>
          <ul className="site-menu__liens list-reset">
            <li style={{ '--i': 0 }}><a href={accueil} aria-current={surAccueil ? 'page' : undefined}>{ui.accueil}</a></li>
            {liens.map((lien, i) => (
              <li key={lien.href} style={{ '--i': i + 1 }}><a href={lien.href} aria-current={actif(lien.href)}>{lien.label}</a></li>
            ))}
          </ul>
        </nav>
        <p className="site-menu__actions" style={{ '--i': 3 }}>
          <a className="site-menu__contact" href={`${chemin(lang, '/a-propos/')}#contact`}>{ui.contact}</a>
          <a className="btn btn--ghost" href="/cv/CV.pdf" download>{ui.monCv}</a>
        </p>
        <span className="site-menu__lapin lapin" data-tete="clin" aria-hidden="true"></span>
      </div>
    </header>
  );
}
