'use client';
// Lien discret vers la même page dans l'autre langue (pied de page).
// La langue est choisie automatiquement d'après le navigateur (script dans
// Squelette.jsx) ; cliquer ici retient le choix pour ne plus être redirigé.
import { usePathname } from 'next/navigation';
import { t, autreLangue } from '../i18n';

export default function LienLangue({ lang = 'fr' }) {
  const ui = t(lang);
  const chemin = usePathname() ?? '/';
  const vers = lang === 'fr' ? 'en' : 'fr';
  const retenir = () => { try { localStorage.setItem('langue', vers); } catch { /* navigation privée */ } };
  return (
    <a href={autreLangue(chemin)} hrefLang={vers} lang={vers} onClick={retenir}>{ui.langue.label}</a>
  );
}
