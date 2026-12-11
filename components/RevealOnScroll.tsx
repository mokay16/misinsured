"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Elements that fade up as they scroll into view. Chosen here rather than marked in
// each page, so markup stays clean. The hero is excluded: it has its own load animation.
const SELECTOR = [
  ".help-intro",
  ".help-card",
  ".proof-bar > *",
  ".split-photo",
  ".split-copy > *",
  ".meet-copy > *",
  ".meet-media",
  ".chat-head",
  ".chat-window",
  ".press .wrap > *",
  ".blog-top",
  ".post-card",
  ".closer-in > *",
  ".step",
  ".area-photo",
  ".area-head",
  ".story-beat",
  ".video-sec .video-frame",
  ".bb-head",
  ".bb-topic",
  ".area-list",
  ".content-body > *",
  ".side-card",
  ".auth-photo",
  ".auth-copy > *",
  ".contact-form",
  ".info-card",
].join(",");

export default function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // Without JS nothing is hidden; with reduced motion we never hide anything either.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.classList.contains("is-in"),
    );

    // Stagger siblings that enter together (cards in a row, items in a column).
    const seen = new Map<Element | null, number>();
    for (const el of els) {
      const i = seen.get(el.parentElement) ?? 0;
      seen.set(el.parentElement, i + 1);
      el.style.setProperty("--reveal-delay", `${Math.min(i, 5) * 80}ms`);
      el.classList.add("reveal");
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
