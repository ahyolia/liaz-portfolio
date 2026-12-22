// Configuration Next.js : site 100 % statique, généré dans out/ (publié par Netlify).
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export statique : un fichier HTML par page, sans serveur Node
  output: 'export',
  // URL avec barre finale : /projets/aima/ → out/projets/aima/index.html
  trailingSlash: true,
  // Pas d'optimisation d'image côté serveur (impossible en export statique)
  images: { unoptimized: true },
  // Page 404 commune au français et à l'anglais (src/app/global-not-found.jsx) :
  // le site a deux layouts racines, (fr) et (en)
  experimental: { globalNotFound: true },
};

export default nextConfig;
