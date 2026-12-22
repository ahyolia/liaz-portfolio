// À propos, version anglaise (/en/a-propos/) : contenu dans components/apropos/APropos.jsx.
import APropos from '../../../../components/apropos/APropos';

export const metadata = {
  title: "About — Camélia Amin Handoyo",
  description: "Introduction, background, CV and contact details of Camélia Amin Handoyo, a BUT MMI graduate available for a fixed-term job in Nouméa from March to July 2027.",
  alternates: { languages: { fr: "/a-propos/" } },
};

export default function Page() {
  return <APropos lang="en" />;
}
