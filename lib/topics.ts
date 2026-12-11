/**
 * Blog topics. Posts are sorted into a topic by keywords in their title (or, failing that, their
 * excerpt), so old posts need no extra front matter. A post can still pin its topic with
 * `topic: <id>` in its front matter. The first topic whose pattern matches wins, so order matters.
 */
export const TOPICS = [
  {
    id: "news",
    label: "Kathleen in the News",
    art: "mic",
    match: /\b(radio|kcbs|kalw|nbc|conference|lecture|publication|certified|graduation|welcome to the new|coming soon|re-focusing|uconn law|insurance education)\b/i,
  },
  {
    id: "home-fire",
    label: "Home, Fire & Property",
    art: "flame",
    match: /\b(fire|wildfire|flood|homeowner|property|coinsurance|public adjuster|insurance adjuster|disaster|delayed insurance payments)/i,
  },
  {
    id: "health-life",
    label: "Health & Life",
    art: "heart",
    match: /\b(health|obamacare|sicko|medical|doctors?|life insurance|illness|preventative|deadly spin|robin williams|retiring abroad)/i,
  },
  {
    id: "claims-rights",
    label: "Claims & Your Rights",
    art: "gavel",
    match: /\b(claims?|bad faith|reservation of rights|sue|punitive|rights|adhesion|lost my insurance|liability|plain writing|covid|illegal insurance|records show)/i,
  },
  {
    id: "industry",
    label: "Industry Watch",
    art: "chart",
    match: /\b(insurers|insurance compan|profitable|loss ratios|regulated|merge|lemonade|zebra|non-profit|commissioner|state rank|global economy|corporation|insurance distribution|businesses|buffett|potter|letters after)/i,
  },
  {
    id: "fun",
    label: "Just for Fun",
    art: "star",
    match: null,
  },
] as const;

export type TopicId = (typeof TOPICS)[number]["id"];
export type TopicArt = (typeof TOPICS)[number]["art"];

/** The title decides first; the excerpt is only consulted when the title says nothing. */
export function topicFor(title: string, excerpt = "", pinned?: string): TopicId {
  const byPin = TOPICS.find((t) => t.id === pinned);
  if (byPin) return byPin.id;
  const specific = TOPICS.filter((t) => t.match !== null);
  const hit = specific.find((t) => t.match!.test(title)) ?? specific.find((t) => t.match!.test(excerpt));
  return hit ? hit.id : "fun";
}

export function topicInfo(id: TopicId) {
  return TOPICS.find((t) => t.id === id)!;
}
