// Génère les images d'aperçu Open Graph (1200 × 630) affichées quand on partage
// un lien du portfolio (LinkedIn, Messenger, Discord, mail…) :
//   public/og/apercu-fr.png  et  public/og/apercu-en.png
// Elles sont déclarées dans les layouts (src/app/(fr)/layout.jsx et (en)/layout.jsx).
// Même DA que le site : fond ivoire, nom en prune (IBM Plex Sans), et la pile
// de bumper stickers de l'accueil (prune, pervenche, jaune beurre).
//
// À relancer si on change le texte, les couleurs ou les stickers :  npm run og
// Polices : Fontsource (licence OFL), dans scripts/polices-og/.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createElement as h } from 'react';
import { ImageResponse } from 'next/og.js';

const racine = new URL('../', import.meta.url);
const lire = (chemin) => readFile(new URL(chemin, racine));

// Palette de src/styles/tokens.css
const c = {
  fond: '#F5EEE3',
  encre: '#1C2326',
  encreDouce: '#555C60',
  prune: '#45233F',
  beurre: '#F2D46B',
  pervenche: '#B4BFDF',
};

const textes = {
  fr: {
    metier: ['Développeuse fullstack,', 'spécialité front-end & UI/UX'],
    lieu: 'Nouméa, Nouvelle-Calédonie',
    signature: 'Fait main par Camélia ©2026',
    bumpers: [
      { texte: 'Disponible de mars à juillet 2027', sous: 'CDD · temps plein · Nouméa et Grand Nouméa' },
      { texte: 'Je code, conçois des interfaces et crée des visuels' },
      { texte: 'Klaxonnez si vous recrutez à Nouméa' },
    ],
  },
  en: {
    metier: ['Full-stack developer,', 'focused on front-end & UI/UX'],
    lieu: 'Nouméa, New Caledonia',
    signature: 'Handmade by Camélia ©2026',
    bumpers: [
      { texte: 'Available from March to July 2027', sous: 'Fixed-term · full time · Nouméa and Greater Nouméa' },
      { texte: 'I code, design interfaces and create visuals' },
      { texte: "Honk if you're hiring in Nouméa" },
    ],
  },
};

const [plex400, plex600, plex700, condensed700, timbre, miniMoi, coq, lapinSvg] = await Promise.all([
  lire('scripts/polices-og/ibm-plex-sans-latin-400-normal.woff'),
  lire('scripts/polices-og/ibm-plex-sans-latin-600-normal.woff'),
  lire('scripts/polices-og/ibm-plex-sans-latin-700-normal.woff'),
  lire('scripts/polices-og/ibm-plex-sans-condensed-latin-700-normal.woff'),
  lire('public/images/perso/stickers/timbre.png'),
  lire('public/images/perso/stickers/mini-moi-couronne.png'),
  lire('public/images/perso/stickers/coq.png'),
  lire('public/images/mascotte/lapin-calme.svg'),
]);
const png = (b) => `data:image/png;base64,${b.toString('base64')}`;
// Le lapin du logo, en prune
const lapin = `data:image/svg+xml;base64,${Buffer.from(lapinSvg.toString().replace('fill="currentColor"', `fill="${c.prune}"`)).toString('base64')}`;

const STYLES_BUMPERS = [
  { fond: c.prune, texte: c.beurre, image: png(timbre), r: -2.5, decale: 0 },
  { fond: c.pervenche, texte: c.prune, image: png(miniMoi), r: 1.5, decale: 28 },
  { fond: c.beurre, texte: c.prune, image: png(coq), r: -1, decale: -6 },
];

function bumper(b, s, signature, i) {
  return h('div', {
    key: i,
    style: {
      display: 'flex', flexDirection: 'column', width: 470, marginLeft: s.decale,
      marginTop: i ? 14 : 0, padding: '14px 18px 8px', borderRadius: 4,
      background: s.fond, color: s.texte, transform: `rotate(${s.r}deg)`,
      boxShadow: '0 1px 1px rgba(28,35,38,0.15), 0 16px 26px -14px rgba(28,35,38,0.55)',
    },
  }, [
    h('div', { key: 'haut', style: { display: 'flex', alignItems: 'center' } }, [
      h('img', { key: 'img', src: s.image, height: 78, style: { height: 78, marginRight: 18, transform: 'rotate(-5deg)' } }),
      h('div', { key: 'txt', style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', flex: 1, textAlign: 'right' } }, [
        h('div', { key: 't', style: { fontFamily: 'Condensed', fontSize: 30, lineHeight: 0.95 } }, b.texte.toUpperCase()),
        b.sous && h('div', { key: 's', style: { fontFamily: 'Plex', fontWeight: 600, fontSize: 15, marginTop: 6 } }, b.sous),
      ]),
    ]),
    h('div', { key: 'mentions', style: { display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 10, fontWeight: 600 } }, [
      h('span', { key: 1 }, signature),
      h('span', { key: 2 }, 'liaz-portfolio.netlify.app'),
      h('span', { key: 3 }, 'Nouméa, NC · 98800'),
    ]),
  ]);
}

function apercu(t) {
  return h('div', {
    style: {
      width: '100%', height: '100%', display: 'flex', position: 'relative',
      background: c.fond, color: c.encre, fontFamily: 'Plex', padding: '56px 64px',
    },
  }, [
    // Colonne texte
    h('div', { key: 'texte', style: { display: 'flex', flexDirection: 'column', width: 600 } }, [
      h('div', { key: 'logo', style: { display: 'flex', alignItems: 'center', color: c.prune, fontWeight: 700, fontSize: 30 } }, [
        h('img', { key: 'l', src: lapin, width: 40, height: 47, style: { marginRight: 10 } }),
        'liazfolio',
      ]),
      h('div', { key: 'nom', style: { display: 'flex', flexDirection: 'column', marginTop: 110, color: c.prune, fontWeight: 700, fontSize: 76, lineHeight: 0.98, letterSpacing: '-0.03em', whiteSpace: 'nowrap' } }, [
        h('span', { key: 1 }, 'Camélia'),
        h('span', { key: 2, style: { marginLeft: 40 } }, 'Amin Handoyo'),
      ]),
      h('div', { key: 'metier', style: { display: 'flex', flexDirection: 'column', marginTop: 32, fontSize: 28, fontWeight: 600, lineHeight: 1.3 } },
        t.metier.map((ligne) => h('span', { key: ligne }, ligne))),
      h('div', { key: 'lieu', style: { marginTop: 12, fontSize: 24, color: c.encreDouce } }, t.lieu),
    ]),

    // Pile de bumper stickers, comme sur l'accueil
    h('div', { key: 'bumpers', style: { position: 'absolute', right: 48, top: 96, display: 'flex', flexDirection: 'column' } },
      t.bumpers.map((b, i) => bumper(b, STYLES_BUMPERS[i], t.signature, i))),
  ]);
}

const fonts = [
  { name: 'Plex', data: plex400, weight: 400, style: 'normal' },
  { name: 'Plex', data: plex600, weight: 600, style: 'normal' },
  { name: 'Plex', data: plex700, weight: 700, style: 'normal' },
  { name: 'Condensed', data: condensed700, weight: 700, style: 'normal' },
];

await mkdir(new URL('public/og/', racine), { recursive: true });
for (const lang of ['fr', 'en']) {
  const image = new ImageResponse(apercu(textes[lang]), { width: 1200, height: 630, fonts });
  const fichier = new URL(`public/og/apercu-${lang}.png`, racine);
  await writeFile(fichier, Buffer.from(await image.arrayBuffer()));
  console.log(`✓ ${fichier.pathname}`);
}
