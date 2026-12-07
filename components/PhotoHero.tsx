import Image from "next/image";

export type HeroPhoto = {
  src: string;
  alt: string;
  /**
   * "figure": a portrait photo shown full height, with a blurred copy of itself
   * filling the rest of the panel (the forest/fog look from the mockup).
   * "cover": a landscape photo that fills the whole panel.
   */
  layout?: "figure" | "cover";
  /** CSS object-position for the photo, e.g. "50% 30%". */
  focus?: string;
};

export default function PhotoHero({
  photo,
  aside,
  compact = false,
  labelledBy,
  children,
}: {
  photo: HeroPhoto;
  /** Optional content floated on the fog, e.g. the rotating quote on the homepage. */
  aside?: React.ReactNode;
  compact?: boolean;
  labelledBy?: string;
  children: React.ReactNode;
}) {
  const layout = photo.layout ?? "figure";
  const panelClass = ["hero-photo", layout, aside ? "has-aside" : "no-aside"].join(" ");

  return (
    <section className={`hero${compact ? " compact" : ""}`} aria-labelledby={labelledBy}>
      <div className="hero-copy">{children}</div>

      <div className={panelClass}>
        {layout === "figure" ? (
          <div className="hp-backdrop" aria-hidden="true">
            <Image src={photo.src} alt="" fill sizes="40vw" quality={40} />
          </div>
        ) : null}
        <div className="hp-figure">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            loading="eager"
            fetchPriority="high"
            sizes={layout === "cover" ? "(max-width: 1020px) 100vw, 60vw" : "(max-width: 1020px) 90vw, 36vw"}
            style={photo.focus ? { objectPosition: photo.focus } : undefined}
          />
        </div>
        <div className="hp-fog" aria-hidden="true" />
        {aside}
      </div>
    </section>
  );
}
