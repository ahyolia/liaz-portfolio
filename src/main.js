// Script partagé par toutes les pages.
// - Smooth scroll Lenis synchronisé avec GSAP ScrollTrigger
// - Apparition des éléments .reveal au scroll
// Si l'utilisateur préfère réduire les animations, rien n'est lancé
// et le site reste en scroll natif, contenu entièrement visible.

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { jouer, sonActif, changerSon } from './sons.js';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Instance Lenis (null si animations réduites) : mise en pause sous la visionneuse
let lenis = null;

function initSmoothScroll() {
  const lenis = new Lenis({ autoRaf: false, anchors: true });

  // Lenis prévient ScrollTrigger à chaque scroll…
  lenis.on('scroll', ScrollTrigger.update);

  // …et c'est le ticker GSAP qui fait avancer Lenis (une seule boucle d'animation)
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

function initReveal() {
  const elements = gsap.utils.toArray('.reveal');
  if (!elements.length) return;

  // Les éléments ne sont masqués qu'ici, par JS :
  // sans JavaScript, ils restent visibles.
  gsap.set(elements, { autoAlpha: 0, y: 32 });

  ScrollTrigger.batch(elements, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.1,
        overwrite: true,
      }),
  });
}

// Stickers d'outils et de compétences : apparition « pop » au scroll
function initStickers() {
  const stickers = gsap.utils.toArray('.tool-sticker, .chips > li');
  if (!stickers.length) return;

  gsap.set(stickers, { scale: 0 });

  ScrollTrigger.batch(stickers, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        scale: 1,
        duration: 0.5,
        ease: 'back.out(2.2)',
        stagger: 0.05,
        overwrite: true,
      }),
  });
}

// ---- En-tête d'étude de cas ([data-case-hero]) ----------------------------
// Composants réutilisables d'une page projet (voir sections.css) :
// titre [data-split] + .mark, scène [data-stage] avec [data-depth], .floaty,
// compteurs [data-count] (data-from optionnel : valeur de départ).

// Découpe le texte d'un élément en mots <span class="split-word"><span>…
// en conservant les éléments enfants (ex. .mark), découpés eux aussi.
function splitWords(el) {
  const inners = [];
  const walk = (parent) => {
    [...parent.childNodes].forEach((node) => {
      if (node.nodeType === Node.ELEMENT_NODE) return walk(node);
      if (node.nodeType !== Node.TEXT_NODE) return;
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) return frag.append(part);
        const word = document.createElement('span');
        const inner = document.createElement('span');
        word.className = 'split-word';
        inner.textContent = part;
        word.append(inner);
        frag.append(word);
        inners.push(inner);
      });
      node.replaceWith(frag);
    });
  };
  walk(el);
  return inners;
}

function initCaseHero() {
  const hero = document.querySelector('[data-case-hero]');
  if (!hero) return;

  const title = hero.querySelector('[data-split]');
  const words = title ? splitWords(title) : [];
  const stage = hero.querySelector('[data-stage]');
  const phones = stage ? stage.querySelectorAll('.phone') : [];
  const floaties = stage ? stage.querySelectorAll('.floaty') : [];

  // Entrée : texte mot à mot, captures qui glissent, flottants qui « pop »,
  // puis le surligneur se dessine
  // (chaque étape n'est ajoutée que si ses éléments existent dans la page)
  const marks = hero.querySelectorAll('.mark');
  const tl = gsap
    .timeline({ defaults: { ease: 'power3.out' } })
    .from(hero.querySelectorAll('.pj-hero__retour'), { autoAlpha: 0, y: 12, duration: 0.5 })
    .from(hero.querySelectorAll('.pj-hero__scene'), { autoAlpha: 0, y: 30, duration: 0.8 }, '-=0.3')
    .from(words, { yPercent: 110, duration: 0.8, stagger: 0.045 }, '-=0.2')
    .from(hero.querySelectorAll('.pj-hero__meta, .lead, .cluster'), { autoAlpha: 0, y: 20, duration: 0.6, stagger: 0.1 }, '-=0.5');
  if (phones.length) tl.from(phones, { autoAlpha: 0, y: 140, rotation: (i) => (i ? 14 : -14), duration: 1.1, stagger: 0.15, ease: 'back.out(1.3)' }, 0.25);
  if (floaties.length) tl.from(floaties, { scale: 0, duration: 0.6, stagger: 0.08, ease: 'back.out(2.5)' }, '-=0.6');
  if (marks.length) tl.fromTo(marks, { backgroundSize: '0% 0.35em' }, { backgroundSize: '100% 0.35em', duration: 0.8, ease: 'power2.inOut' }, '-=0.4');

  // Parallaxe à la souris : chaque [data-depth] suit le pointeur plus ou moins fort
  if (stage && window.matchMedia('(pointer: fine)').matches) {
    const layers = [...stage.querySelectorAll('[data-depth]')].map((el) => ({
      depth: parseFloat(el.dataset.depth) || 1,
      x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' }),
    }));
    const move = (dx, dy) => layers.forEach((l) => { l.x(dx * l.depth * 18); l.y(dy * l.depth * 18); });

    hero.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      move((e.clientX - r.left - r.width / 2) / r.width, (e.clientY - r.top - r.height / 2) / r.height);
    });
    hero.addEventListener('pointerleave', () => move(0, 0));
  }

  // Compteurs (en-tête ou section Résultats) : défilent jusqu'à leur valeur
  // à l'arrivée à l'écran
  document.querySelectorAll('[data-count]').forEach((el) => {
    const counter = { value: parseFloat(el.dataset.from ?? 0) };
    el.textContent = counter.value;
    gsap.to(counter, {
      value: parseFloat(el.dataset.count),
      duration: 1.4,
      ease: 'power2.out',
      snap: { value: 1 },
      onUpdate: () => { el.textContent = counter.value; },
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });
}

// Carrousels : démarrage centré sur la 2e carte (les voisines dépassent
// des deux côtés ; data-carousel-start pour en choisir une autre)
// + flèches précédent / suivant. Toujours actif ; le
// défilement est instantané si l'utilisateur réduit les animations.
function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const items = carousel.children;
    const start = items[carousel.dataset.carouselStart ?? 1];
    if (start) {
      carousel.scrollLeft = start.offsetLeft - (carousel.clientWidth - start.offsetWidth) / 2;
    }

    const root = carousel.closest('[data-carousel-root]');
    const prev = root?.querySelector('[data-carousel-prev]');
    const next = root?.querySelector('[data-carousel-next]');
    if (!prev || !next || !items.length) return;

    const behavior = prefersReducedMotion ? 'auto' : 'smooth';
    const step = () => items[0].offsetWidth + parseFloat(getComputedStyle(carousel).columnGap || 0);

    prev.addEventListener('click', () => carousel.scrollBy({ left: -step(), behavior }));
    next.addEventListener('click', () => carousel.scrollBy({ left: step(), behavior }));

    // Flèches désactivées aux extrémités
    const update = () => {
      const max = carousel.scrollWidth - carousel.clientWidth - 1;
      prev.disabled = carousel.scrollLeft <= 1;
      next.disabled = carousel.scrollLeft >= max;
    };
    carousel.addEventListener('scroll', update, { passive: true });
    update();

    initCarouselDrag(carousel, behavior);
  });
}

// Le point (x, y) est-il posé sur des caractères ? (et pas sur une image ou une marge)
function surTexte(x, y) {
  let node;
  let offset;
  if (document.caretPositionFromPoint) {
    const pos = document.caretPositionFromPoint(x, y);
    node = pos?.offsetNode;
    offset = pos?.offset;
  } else if (document.caretRangeFromPoint) {
    const range = document.caretRangeFromPoint(x, y);
    node = range?.startContainer;
    offset = range?.startOffset;
  }
  if (!node || node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) return false;
  // Le curseur texte tombe aussi sur le mot le plus proche : on vérifie que le
  // point est vraiment dans la boîte du caractère visé (ou de son voisin)
  const range = document.createRange();
  const debut = Math.max(0, Math.min(offset, node.length - 1));
  range.setStart(node, debut);
  range.setEnd(node, Math.min(node.length, debut + 1));
  const boites = [...range.getClientRects()];
  if (debut > 0) {
    range.setStart(node, debut - 1);
    range.setEnd(node, debut);
    boites.push(...range.getClientRects());
  }
  return boites.some((r) => x >= r.left - 2 && x <= r.right + 2 && y >= r.top && y <= r.bottom);
}

// Glisser à la souris (le tactile et le pavé tactile défilent déjà nativement).
// Sur du texte, la souris sélectionne au lieu de faire glisser.
// Au relâchement, la carte la plus proche du centre se recentre ; un geste
// rapide passe à la voisine. Un glissé n'ouvre pas le lien ou l'image visés.
function initCarouselDrag(carousel, behavior) {
  const SEUIL = 6; // px : en dessous, c'est un clic
  let startX = 0;
  let startScroll = 0;
  let startTime = 0;
  let pointerId = null;
  let glisse = false;

  carousel.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (surTexte(e.clientX, e.clientY)) return; // on laisse surligner le texte
    pointerId = e.pointerId;
    startX = e.clientX;
    startScroll = carousel.scrollLeft;
    startTime = performance.now();
    glisse = false;
  });

  carousel.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    if (!glisse && Math.abs(dx) < SEUIL) return;
    if (!glisse) {
      glisse = true;
      carousel.setPointerCapture(pointerId);
      carousel.classList.add('is-dragging');
    }
    carousel.scrollLeft = startScroll - dx;
  });

  const fin = (e) => {
    if (e.pointerId !== pointerId) return;
    pointerId = null;
    if (!glisse) return;

    const dx = e.clientX - startX;
    const rapide = Math.abs(dx) / (performance.now() - startTime) > 0.5;
    const centre = carousel.scrollLeft + carousel.clientWidth / 2;
    const items = [...carousel.children];
    let index = 0;
    items.forEach((item, i) => {
      const d = Math.abs(item.offsetLeft + item.offsetWidth / 2 - centre);
      if (d < Math.abs(items[index].offsetLeft + items[index].offsetWidth / 2 - centre)) index = i;
    });
    // Geste rapide resté sur la même carte : on passe à la voisine
    const depart = startScroll + carousel.clientWidth / 2;
    const surPlace = Math.abs(items[index].offsetLeft + items[index].offsetWidth / 2 - depart) < items[index].offsetWidth / 2;
    if (rapide && surPlace) index = Math.min(items.length - 1, Math.max(0, index + (dx < 0 ? 1 : -1)));

    const cible = items[index];
    carousel.scrollTo({ left: cible.offsetLeft - (carousel.clientWidth - cible.offsetWidth) / 2, behavior });
    jouer('glisse');
    // Magnétisme rétabli une fois la carte recentrée (scrollend, ou délai de secours)
    const retablir = () => carousel.classList.remove('is-dragging');
    if ('onscrollend' in window) carousel.addEventListener('scrollend', retablir, { once: true });
    setTimeout(retablir, 600);
    // Le clic qui suit le relâchement est bloqué juste en dessous ; ensuite on oublie le glissé
    setTimeout(() => { glisse = false; }, 0);
  };
  carousel.addEventListener('pointerup', fin);
  carousel.addEventListener('pointercancel', fin);

  // Après un glissé, le clic qui suit ne doit pas ouvrir le lien ou l'image
  carousel.addEventListener('click', (e) => {
    if (!glisse) return;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  // Pas de glisser-déposer natif des images et des liens
  carousel.addEventListener('dragstart', (e) => e.preventDefault());
}

// Visionneuse (lightbox) : un clic sur une image d'un [data-lightbox]
// l'ouvre en grand dans un <dialog>, avec flèches (boutons ou clavier)
// pour passer aux autres images visibles du même groupe. Échap ferme.
// Les paires .swap sont déjà des boutons ; les autres images sont
// enveloppées ici dans un bouton (sans JS, elles restent de simples images).
function initLightbox() {
  const groups = document.querySelectorAll('[data-lightbox]');
  if (!groups.length) return;

  const en = document.documentElement.lang === 'en';
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', en ? 'Enlarged image' : 'Image agrandie');
  dialog.innerHTML = `
    <figure class="lightbox__figure"><img alt="" /><figcaption></figcaption></figure>
    <button type="button" class="lightbox__btn lightbox__close" aria-label="${en ? 'Close' : 'Fermer'}">×</button>
    <button type="button" class="lightbox__btn lightbox__prev" aria-label="${en ? 'Previous image' : 'Image précédente'}"><svg class="icon" aria-hidden="true"><use href="/icons.svg#arrow"></use></svg></button>
    <button type="button" class="lightbox__btn lightbox__next" aria-label="${en ? 'Next image' : 'Image suivante'}"><svg class="icon" aria-hidden="true"><use href="/icons.svg#arrow"></use></svg></button>`;
  document.body.append(dialog);

  const img = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  let list = [];
  let index = 0;

  const show = (i) => {
    index = (i + list.length) % list.length;
    img.src = list[index].currentSrc || list[index].src;
    img.alt = list[index].alt;
    caption.textContent = list[index].alt;
    dialog.classList.toggle('lightbox--single', list.length < 2);
  };

  const open = (group, target) => {
    list = [...group.querySelectorAll('img')].filter((el) => !el.closest('[hidden]'));
    show(Math.max(0, list.indexOf(target)));
    dialog.showModal();
    lenis?.stop();
  };

  dialog.addEventListener('close', () => lenis?.start());
  dialog.querySelector('.lightbox__close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lightbox__prev').addEventListener('click', () => show(index - 1));
  dialog.querySelector('.lightbox__next').addEventListener('click', () => show(index + 1));
  // Clic sur le fond (hors image et boutons) : fermeture
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  groups.forEach((group) => {
    group.querySelectorAll('img').forEach((el) => {
      if (el.closest('button')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'zoom';
      btn.setAttribute('aria-label', `${en ? 'Enlarge: ' : 'Agrandir : '}${el.alt}`);
      el.replaceWith(btn);
      btn.append(el);
    });

    group.addEventListener('click', (e) => {
      const trigger = e.target.closest('.zoom, [data-swap]');
      if (!trigger || !group.contains(trigger)) return;
      const imgs = trigger.querySelectorAll('img');
      // Paire : on ouvre la face affichée (le verso si la souris la survole)
      open(group, imgs.length > 1 && trigger.matches(':hover') ? imgs[1] : imgs[0]);
    });
  });
}

// Galerie filtrable : les pastilles [data-filter] masquent les items
// dont le data-cat ne correspond pas. Boutons et items sont relus à chaque
// clic (délégation) : les images ajoutées après coup sont filtrées aussi.
function initGalleryFilters() {
  document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    gallery.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn || !gallery.contains(btn)) return;
      const filter = btn.dataset.filter;
      gallery.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      gallery.querySelectorAll('[data-cat]').forEach((item) => {
        item.hidden = filter !== 'all' && item.dataset.cat !== filter;
      });
    });
  });
}

// Bouton « Revenir en haut » : visible après un écran de défilement
function initBackToTop() {
  const bouton = document.querySelector('[data-back-to-top]');
  if (!bouton) return;
  bouton.hidden = false;
  const maj = () => bouton.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.8);
  window.addEventListener('scroll', maj, { passive: true });
  maj();
  bouton.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

// Liens vers un autre site : nouvel onglet, sans donner la main à la page ouverte.
// Une mention cachée prévient les lecteurs d'écran (mailto: et tel: ne sont pas concernés).
function initExternalLinks() {
  document.querySelectorAll('a[href^="http"]').forEach((lien) => {
    if (lien.hostname === window.location.hostname) return;
    lien.target = '_blank';
    lien.relList.add('noopener', 'noreferrer');
    if (!lien.querySelector('.visually-hidden')) {
      lien.insertAdjacentHTML('beforeend', '<span class="visually-hidden"> (nouvel onglet)</span>');
    }
  });
}

// Sound design : bouton du menu (activer / couper, choix mémorisé), puis sons
// au survol (souris seulement), au clic, sur les carrousels et la visionneuse.
function initSons() {
  const bouton = document.querySelector('[data-son]');
  const afficher = () => {
    const actif = sonActif();
    // Bouton bascule : l'intitulé reste fixe, c'est aria-pressed qui dit l'état
    bouton?.setAttribute('aria-pressed', String(actif));
    const en = document.documentElement.lang === 'en';
    bouton?.setAttribute('title', actif ? (en ? 'Turn sound off' : 'Couper le son') : (en ? 'Turn sound on' : 'Activer le son'));
  };
  afficher();
  bouton?.addEventListener('click', () => {
    changerSon(!sonActif());
    afficher();
    if (sonActif()) jouer('activer', { forcer: true });
  });

  const interactif = 'a, button, [role="button"], summary';

  // Survol : un petit « tic » en entrant sur un nouvel élément cliquable
  if (window.matchMedia('(pointer: fine)').matches) {
    let dernier = null;
    document.addEventListener('pointerover', (e) => {
      const el = e.target.closest(interactif);
      if (el === dernier) return;
      dernier = el;
      if (el && el !== bouton) jouer('survol');
    });
  }

  // Clic : son selon l'élément (carrousel, visionneuse, le reste)
  document.addEventListener('click', (e) => {
    const el = e.target.closest(interactif);
    // (clic bloqué après un glisser : pas de son)
    // (data-son-muet : l'élément joue déjà son propre son, ex. le flipbook)
    if (!el || el === bouton || e.defaultPrevented || el.hasAttribute('data-son-muet')) return;
    if (el.matches('[data-carousel-prev], [data-carousel-next], .lightbox__prev, .lightbox__next')) jouer('glisse');
    else if (el.matches('.zoom, [data-swap], .lightbox__close')) jouer('papier');
    else jouer('clic');
  });
}

// ---- Accueil : nom en lettres, bandeau, projets à la une, liste ----------

const DOMAINES_COULEURS = ['dev', 'ux', '3d', 'video', 'motion', 'graphisme'];

// Découpe le texte de [data-lettres] en mots (.mot, insécables) puis en
// lettres (.lettre). Chaque lettre reçoit une couleur de domaine et une
// inclinaison, utilisées au survol (accueil.css). Renvoie les lettres.
function initLettres() {
  const lettres = [];
  document.querySelectorAll('[data-lettres]').forEach((el) => {
    const walk = (parent) => {
      [...parent.childNodes].forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) return walk(node);
        if (node.nodeType !== Node.TEXT_NODE) return;
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(part);
          const mot = document.createElement('span');
          mot.className = 'mot';
          mot.setAttribute('aria-hidden', 'true');
          Array.from(part).forEach((car) => {
            const lettre = document.createElement('span');
            lettre.className = 'lettre';
            lettre.textContent = car;
            const i = lettres.length;
            lettre.style.setProperty('--c-vif', `var(--c-${DOMAINES_COULEURS[i % DOMAINES_COULEURS.length]}-vif)`);
            lettre.style.setProperty('--penche', `${((i * 37) % 17) - 8}deg`);
            mot.append(lettre);
            lettres.push(lettre);
          });
          frag.append(mot);
        });
        node.replaceWith(frag);
      });
    };
    walk(el);
  });
  return lettres;
}

// Entrée du hero : les lettres sautent en place une à une, puis le reste
function initHeroEntree(lettres) {
  const hero = document.querySelector('.hv');
  if (!hero) return;
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from(lettres, {
      yPercent: 120,
      rotation: (i) => ((i * 53) % 40) - 20,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'back.out(1.7)',
      stagger: 0.03,
    }, 0.1)
    .from(hero.querySelectorAll('.hv__metier, .hv__actions'), { autoAlpha: 0, y: 24, duration: 0.7, stagger: 0.12 }, '-=0.5')
    // Les bumper stickers sont « collés » un par un : ils arrivent un peu trop
    // grands et penchés, puis s'aplatissent sur la page
    .from(hero.querySelectorAll('[data-bumper]'), {
      autoAlpha: 0,
      scale: 1.25,
      rotation: (i) => (i % 2 ? 9 : -9),
      y: -30,
      duration: 0.55,
      ease: 'back.out(2.2)',
      stagger: 0.18,
      clearProps: 'transform',
    }, 0.35);
}

// Bandeau défilant : avance en continu, accélère avec la vitesse du scroll
// et change de sens quand on remonte
function initMarquee() {
  document.querySelectorAll('[data-marquee]').forEach((marquee) => {
    const piste = marquee.querySelector('.marquee__piste');
    const groupe = piste?.firstElementChild;
    if (!groupe) return;
    let largeur = groupe.offsetWidth;
    let position = 0;
    let vitesse = 1;
    let sens = 1;
    let penche = 0; // les lettres penchent quand on scrolle vite
    const BASE = 60; // px/s
    const petit = window.matchMedia('(max-width: 40rem)'); // au téléphone : pas d'accélération ni de lettres penchées

    window.addEventListener('resize', () => { largeur = groupe.offsetWidth; });
    ScrollTrigger.create({
      trigger: marquee,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity();
        if (Math.abs(v) < 20 || petit.matches) return;
        sens = v < 0 ? -1 : 1;
        vitesse = Math.min(1 + Math.abs(v) / 250, 9);
      },
    });
    gsap.ticker.add((_, delta) => {
      vitesse += (1 - vitesse) * 0.04; // revient doucement à la vitesse de base
      position -= (BASE * vitesse * sens * delta) / 1000;
      if (position <= -largeur) position += largeur;
      if (position > 0) position -= largeur;
      penche += ((vitesse - 1) * sens * -1.2 - penche) * 0.1;
      piste.style.transform = `translateX(${position}px) skewX(${penche.toFixed(2)}deg)`;
    });
  });
}

// Projets à la une : la section reste fixée et les cartes défilent à
// l'horizontale pendant le scroll (grand écran) ; les images glissent un
// peu moins vite que leur carte (parallaxe)
function initUne() {
  const section = document.querySelector('[data-une]');
  const piste = section?.querySelector('[data-une-piste]');
  if (!piste) return;

  gsap.matchMedia().add('(min-width: 64rem)', () => {
    const distance = () => Math.max(0, piste.scrollWidth - window.innerWidth);
    // Les cartes penchent dans le sens du mouvement, puis se redressent
    const medias = piste.querySelectorAll('.une__media');
    const penche = gsap.quickTo(medias, 'skewX', { duration: 0.5, ease: 'power3.out' });
    let redresse;
    const pencheAvant = penche;
    const pencher = (v) => { pencheAvant(v); clearTimeout(redresse); redresse = setTimeout(() => pencheAvant(0), 120); };
    const defilement = gsap.to(piste, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => pencher(gsap.utils.clamp(-7, 7, self.getVelocity() / -250)),
      },
    });

    piste.querySelectorAll('[data-une-image]').forEach((img) => {
      gsap.fromTo(img, { xPercent: -6, scale: 1.14 }, {
        xPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: img.closest('.une__carte'),
          containerAnimation: defilement,
          start: 'left right',
          end: 'right left',
          scrub: true,
        },
      });
    });
  });
}

// Bandeau contact (bumper sticker) : il se « colle » quand il arrive à l'écran
function initBumperContact() {
  const bumper = document.querySelector('[data-bumper-contact]');
  if (!bumper) return;
  gsap.from(bumper, {
    autoAlpha: 0,
    scale: 1.15,
    rotation: 7,
    y: -40,
    duration: 0.6,
    ease: 'back.out(2)',
    clearProps: 'transform',
    scrollTrigger: { trigger: bumper, start: 'top 80%', once: true },
    onComplete: () => jouer('pose'),
  });
}

// Pied de page : au clic, mon lapin s'écrase, saute en faisant un salto,
// change de couleur en l'air et retombe sur la vague
function initLapinFooter() {
  const bouton = document.querySelector('[data-lapin-saut]');
  if (!bouton) return;
  const lapin = bouton.querySelector('.lapin');
  // Couleurs de la palette (jaune beurre, lilas, pervenche, ivoire) ; à chaque
  // saut il change de couleur et retombe avec un autre de mes lapins
  // (les trois expressions, puis l'ancien logo et sa version granuleuse)
  const couleurs = ['#F2D46B', '#CDB9DC', '#B4BFDF', '#F5EEE3', '#CDB9DC'];
  const tetes = ['calme', 'clin', 'rieur', 'ancien', 'lino'];
  let n = 0;
  let enLair = false;

  bouton.addEventListener('click', () => {
    n = (n + 1) % couleurs.length;
    if (prefersReducedMotion) { bouton.style.color = couleurs[n]; visage(lapin, tetes[n]); return; }
    if (enLair) return;
    enLair = true;
    jouer('pop');
    gsap.timeline({ onComplete: () => { enLair = false; } })
      .to(lapin, { scaleY: 0.75, scaleX: 1.15, duration: 0.1, ease: 'power2.out', transformOrigin: '50% 100%' })
      .call(() => visage(lapin, 'rieur'))
      .to(lapin, { y: -110, scaleY: 1.1, scaleX: 0.92, rotation: 360, duration: 0.42, ease: 'power2.out' })
      .call(() => { bouton.style.color = couleurs[n]; visage(lapin, tetes[n]); }, null, '-=0.2')
      .to(lapin, { y: 0, scaleY: 1, scaleX: 1, duration: 0.32, ease: 'power2.in' })
      .call(() => jouer('pose'))
      .to(lapin, { scaleY: 0.85, scaleX: 1.1, duration: 0.08, yoyo: true, repeat: 1, ease: 'power1.out' })
      .set(lapin, { rotation: 0 });
  });
}

// Page 404 : au clic, mon ancien lapin saute et passe de sa version nette à
// sa version granuleuse (et inversement)
function initLapin404() {
  const bouton = document.querySelector('[data-lapin-404]');
  if (!bouton) return;
  const lapin = bouton.querySelector('.lapin');
  const changer = () => { lapin.dataset.tete = lapin.dataset.tete === 'lino' ? 'ancien' : 'lino'; };
  let enLair = false;
  bouton.addEventListener('click', () => {
    if (prefersReducedMotion) { changer(); return; }
    if (enLair) return;
    enLair = true;
    jouer('pop');
    gsap.timeline({ onComplete: () => { enLair = false; } })
      .to(lapin, { scaleY: 0.8, scaleX: 1.1, duration: 0.1, ease: 'power2.out', transformOrigin: '50% 100%' })
      .to(lapin, { y: -70, scaleY: 1.08, scaleX: 0.95, rotation: -20, duration: 0.35, ease: 'power2.out' })
      .call(changer)
      .to(lapin, { y: 0, scaleY: 1, scaleX: 1, rotation: 0, duration: 0.3, ease: 'power2.in' })
      .call(() => jouer('pose'))
      .to(lapin, { scaleY: 0.88, scaleX: 1.08, duration: 0.08, yoyo: true, repeat: 1 });
  });
}

// ---- Effets communs à tout le site ------------------------------------------

// Curseur : la flèche normale ; sur un lien ou un bouton, mon petit lapin
// apparaît à côté et fait un clin d'œil, au clic il plisse les yeux et s'écrase.
// Sur le pied de page prune, il passe en jaune beurre pour rester visible.
function initCurseur() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  const compagnon = document.createElement('div');
  compagnon.className = 'curseur-lapin';
  compagnon.setAttribute('aria-hidden', 'true');
  compagnon.innerHTML = '<span class="lapin" data-tete="clin"></span>';
  document.body.append(compagnon);
  const tete = compagnon.firstElementChild;

  const x = gsap.quickTo(compagnon, 'x', { duration: 0.25, ease: 'power3' });
  const y = gsap.quickTo(compagnon, 'y', { duration: 0.25, ease: 'power3' });
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x(e.clientX); y(e.clientY);
  });
  document.addEventListener('pointerover', (e) => {
    const lien = e.target.closest('a, button, [role="button"], summary, label, select');
    compagnon.classList.toggle('est-visible', Boolean(lien) && !e.target.closest('.rideau'));
    compagnon.classList.toggle('sur-fonce', Boolean(e.target.closest('.site-footer, .bumper--prune, .site-menu__bouton[aria-expanded="true"]')));
  });
  document.documentElement.addEventListener('pointerleave', () => compagnon.classList.remove('est-visible'));
  document.addEventListener('pointerdown', () => { visage(tete, 'rieur'); compagnon.classList.add('appuie'); });
  document.addEventListener('pointerup', () => { visage(tete, 'clin'); compagnon.classList.remove('appuie'); });
}

// Boutons « magnétiques » : ils se laissent attirer par la souris, puis
// reviennent en place avec un petit rebond
function initMagnetique() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  document.querySelectorAll('[data-magnetique], .btn, .site-nav a, .site-son').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)', overwrite: true });
    });
  });
}

// Transitions de page : six bandes de couleur montent avant de quitter la
// page, puis se retirent à l'arrivée sur la suivante (le <head> garde le
// rideau fermé au premier affichage : classe .rideau-ferme, voir Squelette.jsx)
// Transition de page : au clic, plein de lapins-stickers de couleur se collent
// les uns sur les autres jusqu'à couvrir l'écran ; sur la page suivante, on
// les retire un par un, du haut de la pile vers le bas.
// Expressions du lapin (voir .lapin dans base.css) : calme, rieur, clin, ancien, lino
const visage = (lapin, tete) => {
  if (!lapin) return;
  if (tete === 'calme') delete lapin.dataset.tete;
  else lapin.dataset.tete = tete;
};

function initRideau() {
  const fond = document.querySelector('.rideau__fond');
  const lapin = document.querySelector('.rideau__lapin');
  if (!fond || !lapin) return;
  const tete = lapin.querySelector('.lapin');
  const html = document.documentElement;

  if (html.classList.contains('rideau-ferme')) {
    gsap.set(fond, { clipPath: 'circle(150% at 50% 50%)' });
    gsap.set(lapin, { autoAlpha: 1 });
    html.classList.remove('rideau-ferme');
    visage(tete, 'clin');
    gsap.timeline({ delay: 0.25 })
      // Arrivée : un clin d'œil, puis le lapin saute hors de l'écran (en riant) et le rond se referme
      .call(() => visage(tete, 'rieur'))
      .to(lapin, { y: -30, duration: 0.18, ease: 'power2.out' })
      .to(lapin, { y: 40, scale: 0, duration: 0.25, ease: 'back.in(2)' })
      .to(fond, { clipPath: 'circle(0% at 50% 50%)', duration: 0.45, ease: 'power3.inOut' }, '-=0.1')
      .set(lapin, { autoAlpha: 0, y: 0, scale: 1 })
      .call(() => visage(tete, 'calme'));
  }

  // Retour arrière (page restaurée depuis le cache) : rien ne couvre la page
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    gsap.set(fond, { clipPath: 'circle(0% at 50% 50%)' });
    gsap.set(lapin, { autoAlpha: 0 });
  });

  document.addEventListener('click', (e) => {
    const lien = e.target.closest('a[href]');
    if (!lien || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((lien.target && lien.target !== '_self') || lien.hasAttribute('download')) return;
    const url = new URL(lien.href, location.href);
    if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
    // Ancre dans la même page, ou fichier (CV, PDF…) : pas de transition
    if (url.pathname === location.pathname && url.search === location.search) return;
    if (/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.endsWith('.html')) return;

    e.preventDefault();
    // Couleurs tirées au hasard parmi 6 paires (voir effets.css), jamais deux fois
    // la même de suite ; la page suivante les reprend pour refermer le rond
    const avant = Number(html.dataset.rideau ?? 0);
    const paire = String((avant + 1 + Math.floor(Math.random() * 5)) % 6);
    html.dataset.rideau = paire;
    try { sessionStorage.setItem('rideau', paire); } catch { /* navigation privée */ }
    jouer('page');
    // Départ : le lapin plisse les yeux en sautant dans le rond
    visage(tete, 'rieur');
    const x = `${e.clientX || innerWidth / 2}px`;
    const y = `${e.clientY || innerHeight / 2}px`;
    gsap.timeline({ onComplete: () => { location.href = url.href; } })
      .fromTo(fond, { clipPath: `circle(0% at ${x} ${y})` }, { clipPath: `circle(150% at ${x} ${y})`, duration: 0.5, ease: 'power3.in' })
      .fromTo(lapin, { autoAlpha: 1, scale: 0, rotation: -25 }, { scale: 1, rotation: 0, duration: 0.35, ease: 'back.out(2.2)' }, '-=0.15');
  });
}


// ---- Accueil : la page réagit au scroll et à la souris ----------------------

// Le lapin coureur : il avance en bas de l'écran avec le scroll (sa position =
// où on en est dans la page), bondit à chaque élan, se retourne quand on remonte
function initCoureur() {
  const coureur = document.querySelector('[data-coureur]');
  if (!coureur) return;
  const lapin = coureur.querySelector('[data-coureur-lapin]');
  const allerX = gsap.quickTo(coureur, 'x', { duration: 0.6, ease: 'power3.out' });
  let dernier = window.scrollY;
  let parcouru = 0;
  let sens = 1;
  let repos;

  const placer = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progres = max > 0 ? window.scrollY / max : 0;
    // On s'arrête avant le bouton « haut de page », en bas à droite
    const piste = window.innerWidth - coureur.offsetWidth - 7 * 16;
    allerX(progres * Math.max(0, piste));
  };

  window.addEventListener('scroll', () => {
    const d = window.scrollY - dernier;
    dernier = window.scrollY;
    if (!d) return;
    sens = d > 0 ? 1 : -1;
    parcouru += Math.abs(d);
    // Un bond tous les ~120 px de scroll
    const hauteur = Math.abs(Math.sin((parcouru / 120) * Math.PI));
    gsap.set(lapin, { y: -hauteur * 26, scaleX: sens, rotation: sens * (hauteur * 8 - 4) });
    coureur.style.setProperty('--ombre', 1 - hauteur * 0.5);
    placer();
    clearTimeout(repos);
    repos = setTimeout(() => {
      gsap.to(lapin, { y: 0, rotation: 0, duration: 0.4, ease: 'bounce.out' });
      coureur.style.setProperty('--ombre', 1);
    }, 140);
  }, { passive: true });
  window.addEventListener('resize', placer);
  placer();

  // Au clic : il rit en faisant un salto, puis fait un clin d'œil en retombant
  const tete = lapin.querySelector('.lapin');
  let calme;
  lapin.addEventListener('click', () => {
    jouer('pop');
    clearTimeout(calme);
    visage(tete, 'rieur');
    gsap.timeline()
      .to(lapin, { scaleY: 0.8, duration: 0.1, ease: 'power2.out' })
      .to(lapin, { y: -90, scaleY: 1.1, rotation: `+=${sens * 360}`, duration: 0.45, ease: 'power2.out' })
      .call(() => visage(tete, 'clin'))
      .to(lapin, { y: 0, scaleY: 1, duration: 0.4, ease: 'bounce.out' })
      .set(lapin, { rotation: 0 })
      .call(() => { calme = setTimeout(() => visage(tete, 'calme'), 1200); });
  });

  // Le pied de page a son propre lapin : celui-ci s'efface
  const pied = document.querySelector('.site-footer');
  if (pied) new IntersectionObserver(([e]) => coureur.classList.toggle('coureur--cache', e.isIntersecting)).observe(pied);
}

// Hero : les bumpers suivent un peu la souris (chacun à sa profondeur) et
// s'envolent à des vitesses différentes quand on descend ; le nom remonte
// plus lentement que la page
function initHeroScroll() {
  const hero = document.querySelector('.hv');
  const bumpers = gsap.utils.toArray('.hv [data-bumper]');
  if (!hero || !bumpers.length) return;

  // On attend la fin de l'entrée (les bumpers sont « collés » un par un)
  gsap.delayedCall(1.6, () => {
    gsap.to(hero.querySelector('.hv__texte'), {
      y: -80,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
    bumpers.forEach((b, i) => {
      gsap.to(b, {
        yPercent: -60 - i * 45,
        rotation: (i % 2 ? 1 : -1) * (6 + i * 3),
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
    });

    if (!window.matchMedia('(pointer: fine)').matches) return;
    const suivis = bumpers.map((b) => ({
      x: gsap.quickTo(b, 'x', { duration: 0.8, ease: 'power3.out' }),
      y: gsap.quickTo(b, 'y', { duration: 0.8, ease: 'power3.out' }),
    }));
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      suivis.forEach((s, i) => { const p = 14 + i * 10; s.x(dx * p); s.y(dy * p); });
    });
    hero.addEventListener('pointerleave', () => suivis.forEach((s) => { s.x(0); s.y(0); }));
  });
}

// Présentation : la photo s'ouvre comme une fenêtre pendant le scroll
function initPhotoRevele() {
  const img = document.querySelector('[data-photo-revele] img');
  if (!img) return;
  gsap.fromTo(img,
    { clipPath: 'inset(22% 18% 22% 18% round 1.5rem)', scale: 1.18 },
    {
      clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: img, start: 'top 95%', end: 'center 55%', scrub: 0.6 },
    });
}

// À propos : toucher (ou cliquer) la photo me fait bouder, et inversement.
// Au survol, le CSS fait déjà l'échange ; ici on garde l'état pour le tactile
// et le clavier. Marche aussi sans animations.
function initPhotoHumeur() {
  document.querySelectorAll('[data-photo-humeur] .ap-photo__bouton').forEach((bouton) => {
    bouton.addEventListener('click', () => {
      const boude = bouton.getAttribute('aria-pressed') !== 'true';
      bouton.setAttribute('aria-pressed', String(boude));
      jouer(boude ? 'pop' : 'pose');
    });
  });
}

// À propos : les bumper stickers se collent d'un coup quand on arrive dessus
function initBumpersColles() {
  document.querySelectorAll('[data-bumper-colle]').forEach((bumper, i) => {
    gsap.from(bumper, {
      autoAlpha: 0,
      scale: 1.12,
      rotation: i % 2 ? -6 : 6,
      y: -36,
      duration: 0.6,
      ease: 'back.out(2)',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: { trigger: bumper, start: 'top 82%', once: true },
      onComplete: () => jouer('pose'),
    });
  });
}

// À propos : les tuiles d'outils arrivent par petits paquets, avec un rebond
function initOutils() {
  const tuiles = gsap.utils.toArray('[data-outil]');
  if (!tuiles.length) return;
  gsap.set(tuiles, { autoAlpha: 0, y: 24, scale: 0.85, rotation: () => gsap.utils.random(-8, 8) });
  ScrollTrigger.batch(tuiles, {
    start: 'top 90%',
    once: true,
    onEnter: (lot) => gsap.to(lot, {
      autoAlpha: 1, y: 0, scale: 1, rotation: 0,
      duration: 0.5, ease: 'back.out(2.2)', stagger: 0.04,
      clearProps: 'transform',
    }),
  });
}

// En-tête : un fond ivoire dès qu'on a défilé ; il se cache quand on descend
// et revient dès qu'on remonte (styles .site-header--fond / --cache dans base.css)
// En-tête avec un écran : la fenêtre penchée se redresse au scroll, les stickers montent plus vite (parallaxe), et les
// captures se succèdent en fondu tant que l'en-tête est visible
function initHeroEcran() {
  const hero = document.querySelector('[data-ecran]');
  if (!hero) return;
  const scene = hero.querySelector('[data-ecran-scene]');
  const fenetre = hero.querySelector('[data-ecran-fenetre]');
  const stickers = hero.querySelectorAll('[data-ecran-sticker]');

  gsap.from(scene, { autoAlpha: 0, y: 80, duration: 1.1, ease: 'power3.out', delay: 0.35 });
  if (stickers.length) gsap.from(stickers, { scale: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(2.5)', delay: 1 });

  gsap.fromTo(fenetre, { rotateY: -16, rotateX: 6 }, {
    rotateY: 0,
    rotateX: 0,
    ease: 'none',
    scrollTrigger: { trigger: scene, start: 'top 60%', end: 'bottom 20%', scrub: 0.6 },
  });
  stickers.forEach((sticker, i) => {
    gsap.to(sticker, {
      y: (-40 - i * 30) * (window.innerWidth < 640 ? 0.5 : 1),
      ease: 'none',
      scrollTrigger: { trigger: scene, start: 'top 85%', end: 'bottom top', scrub: true },
    });
  });

  // Diaporama des captures
  const images = [...hero.querySelectorAll('[data-ecran-captures] img')];
  if (images.length < 2) return;
  let index = 0;
  let minuteur;
  const suivante = () => {
    images[index].classList.remove('est-visible');
    index = (index + 1) % images.length;
    images[index].classList.add('est-visible');
  };
  new IntersectionObserver(([entree]) => {
    clearInterval(minuteur);
    if (entree.isIntersecting) minuteur = setInterval(suivante, 3200);
  }).observe(fenetre);
}

// Parallaxe au scroll sur les fiches projet : les visuels de « Ce que j'ai
// fait » glissent à des vitesses différentes (la 2e image, posée en carte, va plus vite)
function initParallaxe() {
  gsap.utils.toArray('[data-parallaxe]').forEach((el) => {
    const force = Number(el.dataset.parallaxe) || 1;
    gsap.fromTo(el, { y: 28 * force }, {
      y: -28 * force,
      ease: 'none',
      scrollTrigger: { trigger: el.closest('.pj-real') ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  // Menu du téléphone ouvert (components/Header.jsx) : la page ne défile plus
  window.addEventListener('menu-mobile', (e) => { if (e.detail) lenis?.stop(); else lenis?.start(); });
  let dernier = window.scrollY;
  let enAttente = false;
  const maj = () => {
    const y = window.scrollY;
    header.classList.toggle('site-header--fond', y > 8);
    if (Math.abs(y - dernier) > 6) {
      header.classList.toggle('site-header--cache', y > dernier && y > 240);
      dernier = y;
    }
    enAttente = false;
  };
  window.addEventListener('scroll', () => {
    if (!enAttente) { enAttente = true; requestAnimationFrame(maj); }
  }, { passive: true });
  maj();
}

initSons();
initHeader();
initExternalLinks();
initPhotoHumeur();
initCarousels();
initLightbox();
initGalleryFilters();

if (!prefersReducedMotion) {
  lenis = initSmoothScroll();
  initRideau();
  initHeroEntree(initLettres());
  initCaseHero();
  initReveal();
  initStickers();
  initMarquee();
  initUne();
  initBumperContact();
  initHeroScroll();
  initPhotoRevele();
  initBumpersColles();
  initOutils();
  initCoureur();
  initCurseur();
  initMagnetique();
  initParallaxe();
  initHeroEcran();
}

// Les éléments animés étaient masqués par la classe .anim-attente (posée dans
// le <head> par layout.jsx) pour ne pas s'afficher avant l'animation. Leur état
// de départ est posé par GSAP, qui l'applique à sa prochaine image : on lève
// le masque deux images plus tard, sinon le contenu apparaît une image en entier.
requestAnimationFrame(() => requestAnimationFrame(() => {
  document.documentElement.classList.remove('anim-attente');
}));

initLapinFooter();
initLapin404();
initBackToTop();

