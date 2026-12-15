/** Contact details used across the site, kept in one place so they never drift apart. */
export const PHONE = {
  /** Dialable form for tel: links. */
  tel: "+18446471415",
  /** Numeric form. */
  digits: "(844) 647-1415",
  /** Vanity form: M-I-S on a keypad is 6-4-7. */
  vanity: "844-MIS-1415",
} as const;

export const FAX = "(415) 366-1415";

export type NavLink = { href: string; label: string };

/** Breadcrumb parents. */
export const CRUMB = {
  help: { href: "/how-we-help", label: "How We Help" },
  about: { href: "/about", label: "About" },
  resources: { href: "/blog", label: "Resources" },
  media: { href: "/media", label: "Media" },
} as const;

/** Sidebar links for the "getting help" pages. */
export const HELP_LINKS: NavLink[] = [
  { href: "/how-we-help", label: "How we help" },
  { href: "/public-adjuster", label: "Public adjusters" },
  { href: "/consumer-insurance-attorney", label: "Insurance attorneys" },
  { href: "/do-i-need-a-public-insurance-adjuster-or-an-attorney", label: "Which one do I need?" },
  { href: "/faq", label: "FAQ" },
];

/** Sidebar links for the about / press pages. */
export const ABOUT_LINKS: NavLink[] = [
  { href: "/about", label: "About Kathleen" },
  { href: "/media", label: "Media & appearances" },
  { href: "/media-inquiries", label: "Media inquiries" },
  { href: "/blog", label: "Resources" },
];
