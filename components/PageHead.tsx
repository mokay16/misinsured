import PhotoHero, { type HeroPhoto } from "./PhotoHero";

export default function PageHead({
  eyebrow,
  lead,
  title,
  lede,
  photo,
}: {
  eyebrow: string;
  /** Optional first line, set light in ink above the maroon title (as in the mockup). */
  lead?: string;
  title: string;
  lede?: string;
  photo: HeroPhoto;
}) {
  return (
    <PhotoHero photo={photo} compact labelledBy="page-title">
      <span className="eyebrow">{eyebrow}</span>
      <h1 id="page-title" className="page-title">
        {lead ? <span className="pt-lead">{lead}</span> : null}
        {title}
      </h1>
      <span className="rule" aria-hidden="true" />
      {lede ? <p className="hero-lede">{lede}</p> : null}
    </PhotoHero>
  );
}
