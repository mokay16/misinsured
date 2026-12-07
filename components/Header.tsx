"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/how-we-help", label: "How We Help" },
  { href: "/blog", label: "Resources" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

/** How far the page scrolls before the header docks as a compact bar. */
const STICK_AT = 160;

export default function Header() {
  const pathname = usePathname();
  // Every page opens with a photo hero except blog articles, so the header floats over it.
  const overHero = !pathname.startsWith("/blog/");
  // The menu is "open for" a specific path, so navigating closes it automatically.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    // A restored scroll position on reload also fires a scroll event, so no initial call is needed.
    const onScroll = () => setStuck(window.scrollY > STICK_AT);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cls = ["site-header", overHero && "over-hero", stuck && "is-stuck", open && "menu-open"]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={cls}>
      <div className="nav">
        <Logo />
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="bars" aria-hidden="true" />
        </button>
        <nav id="primary-nav" className="navlinks" aria-label="Primary">
          {NAV_LINKS.map((l) => {
            const isCurrent = pathname.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} aria-current={isCurrent ? "page" : undefined}>
                {l.label}
              </Link>
            );
          })}
          <Link href="/contact" className="btn gold nav-cta">
            Let&rsquo;s talk <span aria-hidden="true">&rarr;</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
