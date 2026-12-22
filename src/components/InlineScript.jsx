'use client';

// Script inline exécuté pendant la lecture du HTML, avant le premier affichage.
// Côté client il devient text/plain : React n'avertit plus d'un <script> rendu
// dans un composant, et le navigateur ne le rejoue pas (méthode du guide Next
// « preventing flash before hydration »).
export default function InlineScript({ html }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
