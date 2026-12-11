// Hand-drawn style line illustrations used on the "How can we help?" strip and blog covers.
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


function Mic() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <rect x="51" y="6" width="18" height="34" rx="9" fill="var(--gold)" />
      <g {...ink}>
        <rect x="51" y="6" width="18" height="34" rx="9" />
        <path d="M43 30c0 10 8 17 17 17s17-7 17-17" />
        <path d="M60 47v12 M48 64h24" />
        <path d="M86 18c4 4 4 12 0 16 M92 12c8 8 8 20 0 28 M34 18c-4 4-4 12 0 16 M28 12c-8 8-8 20 0 28" />
      </g>
    </svg>
  );
}

function Heart() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <circle cx="84" cy="16" r="8" fill="var(--gold)" />
      <g {...ink}>
        <path d="M60 64C40 50 30 40 30 27c0-9 7-16 15-16 6 0 11 4 15 9 4-5 9-9 15-9 8 0 15 7 15 16 0 13-10 23-30 37z" />
        <path d="M8 40h26l5-9 7 18 6-12h56" />
      </g>
    </svg>
  );
}

function Gavel() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <rect x="28" y="58" width="44" height="6" fill="var(--gold)" />
      <g {...ink}>
        <path d="M24 64h52 M30 58h40v6" />
        <path d="M44 14l18-12 14 20-18 12z" />
        <path d="M40 18l6-4 M74 30l6-4" />
        <path d="M67 28l34 30" />
        <path d="M84 8l8-4 M90 16l9-1 M86 2l2-1" />
      </g>
    </svg>
  );
}

function Chart() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <rect x="74" y="24" width="12" height="40" fill="var(--gold)" />
      <g {...ink}>
        <path d="M8 64h104" />
        <path d="M22 64V44h12v20 M44 64V34h12v20 M74 64V24h12v40" />
        <path d="M58 64V40h12v24 M90 64V12h12v52" />
        <path d="M16 36l24-14 20 8 24-18 18-6" />
        <path d="M96 4l6 2-2 6" />
      </g>
    </svg>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <path d="M60 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="var(--gold)" />
      <g {...ink}>
        <path d="M60 8l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" />
        <path d="M22 20v10 M17 25h10 M96 44v10 M91 49h10 M30 56l4 4 M90 12l4-4" />
        <path d="M12 66h96" />
      </g>
    </svg>
  );
}

function Doc() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <rect x="70" y="40" width="22" height="22" rx="11" fill="var(--gold)" />
      <g {...ink}>
        <path d="M36 66V4h36l12 12v50z" />
        <path d="M72 4v12h12" />
        <path d="M44 22h20 M44 30h32 M44 38h32 M44 46h18 M44 54h14" />
        <path d="M74 51l4 4 8-9" />
      </g>
    </svg>
  );
}

function Stamp() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <g {...ink}>
        <path d="M24 66V8h44l10 10v48z" />
        <path d="M32 20h22 M32 28h30" />
      </g>
      <g transform="rotate(-12 70 46)">
        <rect x="44" y="34" width="56" height="22" fill="none" stroke="var(--maroon)" strokeWidth="2.4" />
        <text x="72" y="50" textAnchor="middle" fontSize="13" letterSpacing="1.5" fill="var(--maroon)" style={{ fontFamily: "var(--font-slab)" }}>
          DENIED
        </text>
      </g>
      <rect x="84" y="2" width="10" height="10" fill="var(--gold)" transform="rotate(20 89 7)" />
    </svg>
  );
}

function Shield() {
  return (
    <svg viewBox="0 0 120 70" aria-hidden="true">
      <path d="M60 10l20 7v15c0 14-9 24-20 30-11-6-20-16-20-30V17z" fill="var(--gold)" opacity=".9" />
      <g {...ink}>
        <path d="M60 4l26 9v19c0 18-12 30-26 36-14-6-26-18-26-36V13z" />
        <path d="M50 35l7 7 14-15" />
        <path d="M14 40h12 M94 40h12 M20 26l8 4 M100 26l-8 4" />
      </g>
    </svg>
  );
}

const ART = { house: House, door: Door, flame: Flame, mic: Mic, heart: Heart, gavel: Gavel, chart: Chart, star: Star, doc: Doc, stamp: Stamp, shield: Shield };
export type ArtName = keyof typeof ART;

export default function LineArt({ name }: { name: ArtName }) {
  const A = ART[name];
  return (
    <div className="lineart">
      <A />
    </div>
  );
}
