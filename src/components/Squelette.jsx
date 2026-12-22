// Squelette commun à toutes les pages : <html lang>, <head>, lien d'évitement,
// header, footer. Utilisé par les deux layouts racines :
// src/app/(fr)/layout.jsx (lang="fr") et src/app/(en)/layout.jsx (lang="en").
import 'lenis/dist/lenis.css';
import '../styles/main.css';
import Header from './Header';
import Footer from './Footer';
import BackToTop from './BackToTop';
import Animations from './Animations';
import { t } from '../i18n';

export default function Squelette({ lang = 'fr', children }) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {/* Avant le premier affichage : masque les éléments animés (.anim-attente)
             jusqu'à ce que src/main.js pose leur état de départ, et garde le rideau
             fermé si on arrive par une transition de page (.rideau-ferme, voir
             initRideau dans main.js). Rien de tout ça si l'utilisateur réduit les
             animations, et tout saute au bout de 4 s si le script ne se charge pas. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "(function(){try{var p=location.pathname,en=/^\\/en(\\/|$)/.test(p),ua=navigator.userAgent;if(/bot|crawl|spider|slurp|lighthouse|preview/i.test(ua))return;var v=localStorage.getItem('langue');if(!v){var n=((navigator.languages&&navigator.languages[0])||navigator.language||'fr').toLowerCase();v=n.indexOf('fr')===0?'fr':'en'}if(v==='en'&&!en&&p.indexOf('/academique')!==0)location.replace('/en'+p+location.search+location.hash);else if(v==='fr'&&en)location.replace((p.replace(/^\\/en(?=\\/|$)/,'')||'/')+location.search+location.hash)}catch(e){}})();if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var h=document.documentElement;h.classList.add('anim-attente');try{var r=sessionStorage.getItem('rideau');if(r){h.classList.add('rideau-ferme');h.setAttribute('data-rideau',r);sessionStorage.removeItem('rideau')}}catch(e){}setTimeout(function(){h.classList.remove('anim-attente','rideau-ferme')},4000)}",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+Condensed:wght@600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
        />
      </head>
      <body>
        <Header lang={lang} />
        {children}
        <Footer lang={lang} />
        <BackToTop lang={lang} />
        {/* Transition de page : un rond lilas grandit depuis le clic, mon lapin
             saute dedans, puis le rond se referme sur la page suivante
             (initRideau dans src/main.js, styles dans effets.css) */}
        <div className="rideau" aria-hidden="true">
          <span className="rideau__fond"></span>
          <span className="rideau__lapin"><span className="lapin" /></span>
        </div>
        <div className="lapins-precharges" aria-hidden="true">
          <span className="lapin" data-tete="rieur" /><span className="lapin" data-tete="clin" /><span className="lapin" data-tete="ancien" /><span className="lapin" data-tete="lino" />
        </div>
        <Animations />
      </body>
    </html>
  );
}
