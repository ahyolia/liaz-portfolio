// sitemap.xml, généré au build (publié sur /sitemap.xml, déclaré dans public/robots.txt).
// Les pages sont trouvées automatiquement : tout dossier de src/app/(fr)/ qui contient
// un page.jsx, sauf le volet académique (privé). Chaque page française est liée à sa
// version anglaise sous /en/ quand elle existe (balises hreflang).
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { SITE_URL } from '../data/site';

export const dynamic = 'force-static';

const APP = join(process.cwd(), 'src', 'app');
const EXCLUS = ['academique'];

// Chemins (« /projets/aima/ ») de toutes les pages sous un dossier
function pages(dossier, prefixe = '/') {
  const trouvees = existsSync(join(dossier, 'page.jsx')) ? [prefixe] : [];
  for (const entree of readdirSync(dossier, { withFileTypes: true })) {
    if (!entree.isDirectory() || EXCLUS.includes(entree.name)) continue;
    trouvees.push(...pages(join(dossier, entree.name), `${prefixe}${entree.name}/`));
  }
  return trouvees;
}

const url = (chemin) => `${SITE_URL}${chemin}`;

// Accueil d'abord, puis pages principales, puis fiches projet
const priorite = (chemin) => (chemin === '/' ? 1 : chemin.split('/').length <= 3 ? 0.8 : 0.6);

export default function sitemap() {
  const fr = pages(join(APP, '(fr)'));
  const en = new Set(pages(join(APP, '(en)', 'en'), '/en/'));

  return fr.flatMap((chemin) => {
    const versionEn = `/en${chemin}`;
    const traduite = en.has(versionEn);
    const alternates = traduite ? { languages: { fr: url(chemin), en: url(versionEn) } } : undefined;
    const entree = (c) => ({ url: url(c), changeFrequency: 'monthly', priority: priorite(chemin), ...(alternates && { alternates }) });
    return traduite ? [entree(chemin), entree(versionEn)] : [entree(chemin)];
  });
}
