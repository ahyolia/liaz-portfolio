// Bandeau « Intéressé(e) ? Contactez-moi » en bas de l'accueil
// (src/components/accueil/Accueil.jsx) : un grand bumper sticker, de la même
// famille que ceux du hero (styles .bumper dans src/styles/accueil.css).
// Il se « colle » quand il arrive à l'écran (initBumperContact dans src/main.js).
import { t } from '../i18n';
import { TEXTES } from './accueil/textes';

const LIENS = [
  { href: 'https://www.linkedin.com/in/camelia-amin-handoyo/', label: 'LinkedIn', icone: 'linkedin' },
  { href: 'mailto:camhdyo@gmail.com', label: null, icone: 'mail' },
  { href: 'https://www.instagram.com/caamhy/', label: 'Instagram', icone: 'instagram' },
];

export default function ContactBand({ lang = 'fr' }) {
  const ui = t(lang);

  return (
    <section className="contact-band" aria-labelledby="titre-contact">
      <div className="container">
        <div className="bumper bumper--beurre bumper--contact" data-bumper-contact="">
          <img className="bumper__image" src="/images/perso/stickers/mini-moi-chapeau.png" alt="" loading="lazy" />
          <div className="contact-band__contenu">
            <h2 id="titre-contact" className="contact-band__titre">{ui.contactBand}</h2>
            <ul className="contact-links list-reset">
              {LIENS.map((l) => (
                <li key={l.icone}>
                  <a href={l.href} data-magnetique="">
                    <svg className="icon" aria-hidden="true"><use href={`/icons.svg#${l.icone}`}></use></svg>
                    {l.label ?? ui.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <img className="bumper__image contact-band__signature" src="/images/perso/stickers/signature-liaz.png" alt="" loading="lazy" />
          <p className="bumper__mentions" aria-hidden="true">
            <span>{TEXTES[lang].bumperSignature}</span>
            <span>liaz-portfolio.netlify.app</span>
            <span>Nouméa, NC · 98800</span>
          </p>
        </div>
      </div>
    </section>
  );
}
