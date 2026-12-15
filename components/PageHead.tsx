import Image from "next/image";
import Link from "next/link";

export type Crumb = { href: string; label: string };

/**
 * Interior hero: breadcrumbs, title and lede on a light panel, with the page photo flush to the right edge.
 * Styled as the opposite of the homepage hero so inner pages read as inner pages.
 */
export default function PageHead({
  crumbs = [],
  current,
  eyebrow,
  lead,
  title,
  lede,
  meta,
  photo,
  article = false,
}: {
  /** Pages between Home and this one, e.g. How We Help for the adjuster page. */
  crumbs?: Crumb[];
  /** Short label for this page in the breadcrumb trail; defaults to the title. */
  current?: string;
  eyebrow?: string;
  /** Optional first line, set light in ink above the maroon title. */
  lead?: string;
  title: string;
  lede?: string;
  /** Small caps line under the title (dates, topics). */
  meta?: React.ReactNode;
  /** Photo shown flush right; focus picks the crop. */
  photo?: { src: string; alt: string; focus?: string };
  /** Line the band up with a centred reading column (blog posts). */
  article?: boolean;
}) {
  return (
    <header
      className={["page-head", photo && "has-photo", article && "is-article"].filter(Boolean).join(" ")}
      aria-labelledby="page-title"
    >
      <div className="ph-in">
        <div className="ph-copy">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li>
                <Link href="/">Home</Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.href}>
                  <Link href={c.href}>{c.label}</Link>
                </li>
              ))}
              <li aria-current="page">{current ?? title}</li>
            </ol>
          </nav>
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h1 id="page-title" className="page-title">
            {lead ? <span className="pt-lead">{lead}</span> : null}
            {title}
          </h1>
          {lede ? <p className="ph-lede">{lede}</p> : null}
          {meta ? null : <span className="rule" aria-hidden="true" />}
          {meta ? <div className="ph-meta">{meta}</div> : null}
        </div>
        {photo ? (
          <div className="ph-photo">
            <div className="ph-frame">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="(max-width: 860px) 100vw, 44vw"
                style={photo.focus ? { objectPosition: photo.focus } : undefined}
              />
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
