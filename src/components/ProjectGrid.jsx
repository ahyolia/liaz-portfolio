'use client';
// Grille de la page Projets avec un filtre par domaine.
// Filtres : du texte simple ; sous le filtre actif, une barre prune qui
// glisse (et s'étire pendant le trajet) d'un filtre à l'autre, avec mon petit
// lapin qui saute par-dessus pour s'y poser. Le bouton s'écrase un peu quand
// on appuie (styles : .project-filters dans src/styles/projet.css).
// Cartes : toutes restent dans la page, celles qui ne correspondent pas sont
// masquées (hidden). Au changement de filtre (GSAP Flip), celles qui partent
// rétrécissent et s'effacent, celles qui restent glissent à leur nouvelle
// place, et les nouvelles arrivent avec un petit rebond.
// Les domaines viennent de DOMAINES et du champ `domaines` de chaque projet
// (src/data/projets.js). Seuls les domaines utilisés par au moins un projet
// sont proposés.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import ProjectCard from './ProjectCard';
import { projets, DOMAINES } from '../data/projets';
import { jouer } from '../sons';
import { t } from '../i18n';

gsap.registerPlugin(Flip);

const reduit = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function ProjectGrid({ lang = 'fr' }) {
  const ui = t(lang);
  const [filtre, setFiltre] = useState('tout');
  const grille = useRef(null);
  const filtres = useRef(null);
  const barre = useRef(null);
  const lapin = useRef(null);
  const etat = useRef(null);
  const premier = useRef(true);
  const domaines = DOMAINES.filter((d) => projets.some((p) => p.domaines?.includes(d.id)));
  const correspond = (p) => filtre === 'tout' || p.domaines?.includes(filtre);
  const nombre = projets.filter(correspond).length;

  const choisir = (id) => {
    if (id === filtre) return;
    jouer('pop');
    if (grille.current) {
      // Position des cartes avant le changement, pour les animer ensuite ;
      // la grille garde sa hauteur pendant que les cartes bougent
      etat.current = Flip.getState(grille.current.children);
      grille.current.style.minHeight = `${grille.current.offsetHeight}px`;
    }
    setFiltre(id);
  };

  // La barre et le lapin vont se poser sous / sur le filtre actif
  const placer = (anime) => {
    const actif = filtres.current?.querySelector('[aria-pressed="true"]');
    if (!actif || !barre.current || !lapin.current) return;
    const x = actif.offsetLeft;
    const y = actif.offsetTop + actif.offsetHeight;
    const w = actif.offsetWidth;
    const lx = x + w / 2 - lapin.current.offsetWidth / 2;
    const ly = actif.offsetTop - lapin.current.offsetHeight + 2;
    // Mobile : les filtres défilent sur une ligne, on centre celui qu'on vient de choisir
    const boite = filtres.current;
    if (anime && boite.scrollWidth > boite.clientWidth) {
      boite.scrollTo({ left: x - (boite.clientWidth - w) / 2, behavior: reduit() ? 'auto' : 'smooth' });
    }
    if (!anime || reduit()) {
      gsap.set(barre.current, { x, y, width: w });
      gsap.set(lapin.current, { x: lx, y: ly });
      return;
    }
    const depart = gsap.getProperty(lapin.current, 'x');
    gsap.timeline()
      // La barre s'étire en partant, puis se resserre sur le filtre
      .to(barre.current, { x, y, width: w, duration: 0.55, ease: 'elastic.out(1, 0.75)' }, 0)
      .fromTo(barre.current, { scaleY: 1 }, { scaleY: 0.5, duration: 0.15, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 0);
    // Il plisse les yeux pendant le saut, et retrouve son air calme en se posant
    const tete = lapin.current.querySelector('.lapin');
    tete.dataset.tete = 'rieur';
    gsap.timeline({ onComplete: () => { delete tete.dataset.tete; } })
      .to(lapin.current, { x: lx, duration: 0.5, ease: 'power1.inOut' }, 0)
      .to(lapin.current, { y: ly - 26, duration: 0.25, ease: 'power2.out' }, 0)
      .to(lapin.current, { y: ly, duration: 0.25, ease: 'power2.in' }, 0.25)
      .to(lapin.current, { scaleX: lx < depart ? -1 : 1, duration: 0.01 }, 0)
      .to(lapin.current, { scaleY: 0.8, duration: 0.08, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }, 0.5);
  };

  useLayoutEffect(() => {
    placer(!premier.current);
    premier.current = false;

    if (!etat.current || !grille.current) return;
    const cartes = [...grille.current.children];
    const visibles = cartes.filter((c) => !c.hidden);
    // Les cartes encore masquées (pas encore arrivées au scroll) s'affichent
    gsap.set(visibles, { autoAlpha: 1, y: 0 });
    const fin = () => {
      if (grille.current) grille.current.style.minHeight = '';
      // Les cartes ont changé de place : ScrollTrigger recalcule ses positions
      window.dispatchEvent(new Event('resize'));
    };
    if (reduit()) {
      fin();
    } else {
      Flip.from(etat.current, {
        targets: cartes,
        absolute: true,
        duration: 0.6,
        ease: 'power3.inOut',
        stagger: 0.03,
        onEnter: (nouvelles) => gsap.fromTo(nouvelles,
          { autoAlpha: 0, scale: 0.85, rotation: () => gsap.utils.random(-5, 5) },
          { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.55, delay: 0.2, ease: 'back.out(1.6)', stagger: 0.05 }),
        onLeave: (parties) => gsap.to(parties, { autoAlpha: 0, scale: 0.85, rotation: () => gsap.utils.random(-5, 5), duration: 0.35, ease: 'power2.in' }),
        onComplete: fin,
      });
    }
    etat.current = null;
  }, [filtre]);

  // Les filtres passent à la ligne autrement si la fenêtre change de taille
  useEffect(() => {
    const surResize = () => placer(false);
    window.addEventListener('resize', surResize);
    document.fonts?.ready.then(surResize);
    return () => window.removeEventListener('resize', surResize);
  }, [filtre]);

  return (
    <div className="stack" style={{ '--flow': 'var(--space-l)' }}>
      <div ref={filtres} className="project-filters" role="group" aria-label={ui.filtrerProjets}>
        <button type="button" aria-pressed={filtre === 'tout'} onClick={() => choisir('tout')}>{ui.tous}</button>
        {domaines.map((d) => (
          <button key={d.id} type="button" data-domaine={d.id} aria-pressed={filtre === d.id} onClick={() => choisir(d.id)}>
            {lang === 'en' ? d.labelEn : d.label}
          </button>
        ))}
        <span ref={barre} className="project-filters__barre" aria-hidden="true"></span>
        <span ref={lapin} className="project-filters__lapin" aria-hidden="true"><span className="lapin"></span></span>
      </div>

      <p className="visually-hidden" aria-live="polite">{ui.projetsAffiches(nombre)}</p>

      <ul ref={grille} className="grid project-grid list-reset" role="list">
        {projets.map((projet) => <ProjectCard key={projet.slug} projet={projet} lang={lang} cache={!correspond(projet)} />)}
      </ul>
    </div>
  );
}
