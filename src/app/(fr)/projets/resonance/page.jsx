// Fiche projet « RESONANCE In Motion » : moodboard animé en motion design.
// Contenu tiré de la page Behance du projet ; la vidéo est lue avec le lecteur
// de Behance (chargé au clic).
import ProjectLayout from '../../../../components/projet/ProjectLayout';
import CaseHero from '../../../../components/projet/CaseHero';
import Contexte from '../../../../components/projet/Contexte';
import EnBref from '../../../../components/projet/EnBref';
import YouTube from '../../../../components/projet/YouTube';
import Liens from '../../../../components/projet/Liens';

const img = '/images/projets/resonance';
const behance = 'https://www.behance.net/gallery/252305951/RESONANCE-In-Motion';
const lecteur = 'https://www-ccv.adobe.io/v1/player/ccv/FbW8zuoJyUD/embed?api_key=behance1&bgcolor=%23191919&autoplay=true';

export const metadata = {
  title: 'RESONANCE in Motion, moodboard animé — Camélia Amin Handoyo',
  description:
    'RESONANCE in Motion, un moodboard animé en motion design (After Effects) qui traduit mon univers créatif.',
};

export default function Page() {
  return (
    <ProjectLayout slug="resonance">
      <CaseHero
        slug="resonance"
        eyebrow="Motion design"
        titre="RESONANCE in Motion, un moodboard qui bouge"
        accroche="Comment se définir quand son identité est une mosaïque en mouvement ?"
        couleur="#DCDDFB"
        liens={[
          { href: behance, label: 'Voir sur Behance' },
        ]}
      >
        <img src={`${img}/colours-of-my-soul.webp`} alt="Image du film : « The colours of my soul ? » au-dessus d'étoiles colorées sur fond bleu nuit" width="1240" height="702" data-depth="0.4" style={{ width: '92%', borderRadius: '1rem', boxShadow: '0 18px 40px -20px rgb(0 0 0 / 0.5)' }} />
        <span className="floaty sticker" data-depth="1.8" style={{ '--x': '0%', '--y': '4%', '--r': '-8deg', '--size': 'auto' }}>1080p · 25 i/s</span>
        <span className="floaty sticker sticker--aqua" data-depth="1.4" style={{ '--x': '74%', '--y': '84%', '--r': '6deg', '--size': 'auto', '--delay': '-2s' }}>✶ ⋆ ˚</span>
      </CaseHero>

      <EnBref
        points={[
          { label: "La consigne", texte: "Un moodboard animé d'au moins 20 secondes, qui représente mon univers créatif." },
          { label: "Mon rôle", texte: "Concept et animation, seule." },
          { label: "Le résultat", texte: "Une animation sur « wash my sins away » de Berlioz, publiée sur Behance.", resultat: true },
          { label: "Le format", texte: "1080p, 25 images/s, 20 s minimum." },
        ]}
      />

      <Contexte
        outils={[{ nom: 'After Effects', icone: '/images/tools/aftereffects.svg' }]}
        sommaire={[
          { href: '#video', label: "La vidéo" },
          { href: '#liens', label: "Liens" },
        ]}
      >
        <p>La consigne était de réaliser un <b>« moodboard animé »</b> ou un <b>showreel personnel</b> d'au moins 20 secondes, qui représente <b>mon univers créatif</b>, ma sensibilité artistique et mon identité visuelle.</p>
        <p>Plutôt qu'un portrait figé, j'ai choisi de traduire <b>mon monde intérieur</b> par des <span className="hl">mouvements fluides</span>, des géométries qui contrastent et des espaces profonds, comme une introspection sur un moi qui échappe aux cases.</p>
        <p>Côté technique, j'ai travaillé la <b>typographie animée</b>, un <b>rythme calé sur la musique</b> et la <b>composition vectorielle</b>.</p>
      </Contexte>

      <YouTube
        titre="Le film"
        intro="Lecture avec le lecteur de Behance."
        embed={lecteur}
        lien={behance}
        plateforme="Behance"
        poster={`${img}/colours-of-my-soul.webp`}
        legende="RESONANCE In Motion, moodboard animé de Camélia Amin Handoyo"
      />

      <Liens liens={[{ href: behance, label: 'Le projet sur Behance' }]} />
    </ProjectLayout>
  );
}
