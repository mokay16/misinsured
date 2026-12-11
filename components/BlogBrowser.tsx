"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import PostCard from "./PostCard";
import { TOPICS, type TopicId } from "@/lib/topics";

export type BrowserPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image?: string;
  topic: TopicId;
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’‘]/g, "'");

export default function BlogBrowser({ posts, startHere }: { posts: BrowserPost[]; startHere: BrowserPost[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<TopicId | "all">("all");
  const q = useDeferredValue(query);

  const counts = useMemo(() => {
    const c = new Map<TopicId, number>();
    for (const p of posts) c.set(p.topic, (c.get(p.topic) ?? 0) + 1);
    return c;
  }, [posts]);

  const filtering = q.trim() !== "" || topic !== "all";

  const results = useMemo(() => {
    if (!filtering) return [];
    const words = norm(q).split(/\s+/).filter(Boolean);
    return posts.filter((p) => {
      if (topic !== "all" && p.topic !== topic) return false;
      const hay = norm(`${p.title} ${p.excerpt}`);
      return words.every((w) => hay.includes(w));
    });
  }, [posts, q, topic, filtering]);

  return (
    <div className="blog-browser">
      <div className="bb-tools">
        <label className="bb-search">
          <span className="sr-only">Search articles</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            type="search"
            placeholder="Search articles: wildfire, bad faith, adjuster…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="bb-chips" role="group" aria-label="Filter by topic">
          <button type="button" aria-pressed={topic === "all"} onClick={() => setTopic("all")}>
            All topics
          </button>
          {TOPICS.map((t) => (
            <button key={t.id} type="button" aria-pressed={topic === t.id} onClick={() => setTopic(t.id)}>
              {t.label} <span className="bb-n">{counts.get(t.id) ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      {filtering ? (
        <section aria-live="polite" aria-label="Search results">
          <p className="bb-count">
            {results.length === 0
              ? "No articles match that search."
              : `${results.length} article${results.length === 1 ? "" : "s"}`}
            {filtering ? (
              <button
                type="button"
                className="textlink small"
                onClick={() => {
                  setQuery("");
                  setTopic("all");
                }}
              >
                Clear
              </button>
            ) : null}
          </p>
          {results.length === 0 ? (
            <p className="bb-empty">
              Can&rsquo;t find what you&rsquo;re looking for? <Link href="/contact">Ask us directly</Link> &mdash; we&rsquo;re
              happy to help.
            </p>
          ) : (
            <div className="blog-grid">
              {results.map((p) => (
                <PostCard key={p.slug} href={`/blog/${p.slug}`} image={p.image} date={p.date} title={p.title} topic={p.topic} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          <section aria-labelledby="start-here">
            <div className="bb-head">
              <span className="eyebrow">Start here</span>
              <h2 id="start-here" className="display">
                Guides for when your claim goes wrong
              </h2>
            </div>
            <div className="blog-grid">
              {startHere.map((p) => (
                <PostCard key={p.slug} href={`/blog/${p.slug}`} image={p.image} date={p.date} title={p.title} topic={p.topic} />
              ))}
            </div>
          </section>

          <section className="bb-archive" aria-labelledby="archive">
            <div className="bb-head">
              <span className="eyebrow">The archive</span>
              <h2 id="archive" className="display">
                Browse all {posts.length} articles by topic
              </h2>
            </div>
            {TOPICS.map((t) => {
              const list = posts.filter((p) => p.topic === t.id);
              if (list.length === 0) return null;
              return (
                <details key={t.id} className="bb-topic">
                  <summary>
                    <span>{t.label}</span>
                    <span className="bb-n">{list.length}</span>
                  </summary>
                  <ul>
                    {list.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/blog/${p.slug}`}>
                          <span className="bb-date">{p.date}</span>
                          <span className="bb-title">{p.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              );
            })}
          </section>
        </>
      )}
    </div>
  );
}
