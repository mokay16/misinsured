// Hand-drawn style line illustrations used on the "How can we help?" strip.
// Ink strokes with a single gold accent, matching the mockup.

const ink = { stroke: "currentColor", strokeWidth: 1.6, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function House() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <circle cx="94" cy="32" r="12" fill="var(--gold)" stroke="none" />
      <g {...ink}>
        <path d="M4 64h112" />
        <path d="M18 64V30l44-6v40" />
        <path d="M14 31l50-8" />
        <path d="M62 64V36h40v28" />
        <path d="M58 37l48-3" />
        <path d="M30 18h18v9" />
        <path d="M30 18v11" />
        <path d="M26 40h12v10H26z M32 40v10" />
        <path d="M44 46h10v18" />
        <path d="M68 44h28v20 M75 44v20 M82 44v20 M89 44v20" />
        <path d="M22 54h18" />
      </g>
    </svg>
  );
}

function Door() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <rect x="32" y="2" width="10" height="26" fill="var(--gold)" />
      <g {...ink}>
        <path d="M8 66h104" />
        <path d="M36 66V6h44v60" />
        <path d="M42 66V12h32v54" />
        <path d="M47 18h10v16H47z M59 18h10v16H59z" />
        <path d="M47 40h22v20H47z" />
        <circle cx="71" cy="46" r="1.2" />
        <path d="M30 66V8 M86 66V8" />
        <path d="M92 66h14l-2-10h-10z" />
        <path d="M99 56c0-8-6-12-6-18 M99 56c0-7 4-12 7-16 M99 52c-3-4-8-5-10-4 M99 48c3-3 7-3 9-2" />
      </g>
    </svg>
  );
}

function Flame() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <path d="M60 66c-10 0-16-7-14-16 2-7 9-9 10-16 6 6 9 10 12 16 3 8-1 16-8 16z" fill="var(--gold)" stroke="none" />
      <g {...ink}>
        <path d="M60 68c-16 0-26-10-24-26 2-12 12-16 14-30 4 6 6 12 6 18 4-4 6-10 6-16 10 8 20 20 20 32 0 14-10 22-22 22z" />
        <path d="M50 30c-6 6-8 12-8 18" />
      </g>
    </svg>
  );
}

const ART = { house: House, door: Door, flame: Flame };
export type ArtName = keyof typeof ART;

export default function LineArt({ name }: { name: ArtName }) {
  const A = ART[name];
  return (
    <div className="lineart">
      <A />
    </div>
  );
}
