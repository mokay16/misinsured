"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 7000;

export default function HeroMessage() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % 2), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="hero-msg">
      <figure className={`hm-slide${index === 0 ? " is-active" : ""}`} aria-hidden={index !== 0}>
        <span className="hm-mark" aria-hidden="true">
          &ldquo;
        </span>
        <blockquote>
          You shouldn&rsquo;t have to become an insurance expert just because something went wrong.
        </blockquote>
      </figure>
      <div className={`hm-slide hm-creds${index === 1 ? " is-active" : ""}`} aria-hidden={index !== 1}>
        <span className="hm-lead">Expertise on your side:</span>
        <span className="hm-role">Insurance Attorney</span>
        <span className="hm-plus" aria-hidden="true">
          +
        </span>
        <span className="hm-role">Public Adjuster</span>
      </div>
    </div>
  );
}
