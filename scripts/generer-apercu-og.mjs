// Génère les images d'aperçu Open Graph (1200 × 630) affichées quand on partage
// un lien du portfolio (LinkedIn, Messenger, mail…) :
//   public/og/apercu-fr.png  et  public/og/apercu-en.png
// Elles sont déclarées dans les layouts (src/app/(fr)/layout.jsx et (en)/layout.jsx).
//
// À relancer seulement si on change le texte ou la photo :  npm run og
// Polices : Fontsource (licence OFL), dans scripts/polices-og/.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createElement as h } from 'react';
import { ImageResponse } from 'next/og.js';

const racine = new URL('../', import.meta.url);
const lire = (chemin) => readFile(new URL(chemin, racine));

const couleurs = {
  fond: '#F6F1EB',
  encre: '#1E3A44',
  encreDouce: '#4A6169',
  rose: '#EB4560',
  roseFonce: '#C02B47',
  aqua: '#86DCE0',
  jaune: '#DDD658',
  creme: '#FCF9E3',
  blanc: '#FFFFFF',
};

const textes = {
  fr: {
    accroche: 'Portfolio',
    metier: 'Développeuse web',
    specialite: 'front-end & UI/UX design',
    lieu: 'Nouméa, Nouvelle-Calédonie',
  },
  en: {
    accroche: 'Portfolio',
    metier: 'Web developer',
    specialite: 'front-end & UI/UX design',
    lieu: 'Nouméa, New Caledonia',
  },
};

const [fraunces, plex400, plex600, mono, gochi, photo] = await Promise.all([
  lire('scripts/polices-og/fraunces-latin-600-normal.woff'),
  lire('scripts/polices-og/ibm-plex-sans-latin-400-normal.woff'),
  lire('scripts/polices-og/ibm-plex-sans-latin-600-normal.woff'),
  lire('scripts/polices-og/ibm-plex-mono-latin-400-normal.woff'),
  lire('scripts/polices-og/gochi-hand-latin-400-normal.woff'),
  lire('public/images/perso/photo-camelia.jpg'),
]);
const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

function apercu(t) {
  return h('div', {
    style: {
      width: '100%', height: '100%', display: 'flex', position: 'relative',
      background: couleurs.fond, color: couleurs.encre, fontFamily: 'Plex',
      padding: '64px 72px', overflow: 'hidden',
    },
  }, [
    // Bandeau aqua en bas, comme les sections du site
    h('div', { key: 'bande', style: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: couleurs.aqua } }),

    // Colonne texte
    h('div', { key: 'texte', style: { display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 720, position: 'relative' } }, [
      h('div', { key: 'eyebrow', style: { fontFamily: 'Gochi', fontSize: 44, color: couleurs.roseFonce, transform: 'rotate(-3deg)', marginBottom: 8 } }, t.accroche),
      h('div', { key: 'nom', style: { display: 'flex', flexDirection: 'column', fontFamily: 'Fraunces', fontSize: 96, lineHeight: 1.02, letterSpacing: '-0.02em' } }, [
        h('span', { key: 1 }, 'Camélia'),
        h('span', { key: 2 }, 'Amin Handoyo'),
      ]),
      h('div', { key: 'metier', style: { display: 'flex', alignItems: 'center', marginTop: 28, fontSize: 34, fontWeight: 600 } }, [
        h('span', { key: 1, style: { background: couleurs.jaune, padding: '2px 12px' } }, t.metier),
      ]),
      h('div', { key: 'spe', style: { marginTop: 10, fontSize: 30, color: couleurs.encreDouce } }, t.specialite),
      // Ticket avec l'adresse du site
      h('div', {
        key: 'ticket',
        style: {
          display: 'flex', alignItems: 'center', marginTop: 40, alignSelf: 'flex-start',
          background: couleurs.creme, fontFamily: 'Mono', fontSize: 22, padding: '12px 20px',
          boxShadow: '0 6px 18px rgba(30, 58, 68, 0.18)',
        },
      }, [
        // Étoile du logo (même tracé que public/favicon.svg)
        h('svg', { key: 1, width: 26, height: 26, viewBox: '8 8 48 48', style: { marginRight: 14 } },
          h('polygon', { points: '32.00,12.50 37.58,25.81 51.97,27.01 41.04,36.44 44.34,50.49 32.00,43.00 19.66,50.49 22.96,36.44 12.03,27.01 26.42,25.81', fill: '#FC5971', stroke: '#FC5971', strokeWidth: 4, strokeLinejoin: 'round' })),
        h('span', { key: 2 }, t.lieu),
      ]),
    ]),

    // Polaroid
    h('div', {
      key: 'polaroid',
      style: {
        position: 'absolute', right: 80, top: 70, display: 'flex', flexDirection: 'column',
        background: couleurs.blanc, padding: '16px 16px 56px', transform: 'rotate(4deg)',
        boxShadow: '0 14px 34px rgba(30, 58, 68, 0.25)',
      },
    }, [
      h('img', { key: 'photo', src: photoSrc, width: 300, height: 360, style: { objectFit: 'cover' } }),
      // Morceau de scotch
      h('div', { key: 'scotch', style: { position: 'absolute', top: -18, left: 110, width: 120, height: 36, background: 'rgba(252, 89, 113, 0.75)', transform: 'rotate(-6deg)' } }),
    ]),
  ]);
}

const fonts = [
  { name: 'Fraunces', data: fraunces, weight: 600, style: 'normal' },
  { name: 'Plex', data: plex400, weight: 400, style: 'normal' },
  { name: 'Plex', data: plex600, weight: 600, style: 'normal' },
  { name: 'Mono', data: mono, weight: 400, style: 'normal' },
  { name: 'Gochi', data: gochi, weight: 400, style: 'normal' },
];

await mkdir(new URL('public/og/', racine), { recursive: true });
for (const lang of ['fr', 'en']) {
  const image = new ImageResponse(apercu(textes[lang]), { width: 1200, height: 630, fonts });
  const fichier = new URL(`public/og/apercu-${lang}.png`, racine);
  await writeFile(fichier, Buffer.from(await image.arrayBuffer()));
  console.log(`✓ ${fichier.pathname}`);
}
