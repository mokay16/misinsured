import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import BlogBrowser, { type BrowserPost } from "@/components/BlogBrowser";
import { getAllPosts, formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insurance news, consumer rights, and commentary from MisInsured.",
};

/** Hand-picked guides shown first: the posts most useful to someone with a claim in trouble. */
const START_HERE = [
  "why-should-you-hire-a-public-adjuster",
  "tips-for-filing-your-insurance-claim",
  "wildfire-victims-your-story-needs-to-be-heard",
  "the-reservation-of-rights-quite-possibly-the-dirtiest-trick-in-your-insurers-book",
  "bad-faith",
  "my-insurer-did-not-pay-and-i-want-to-sue-them-how-much-time-do-i-have",
];

export default function BlogPage() {
  // Newest first; the date is formatted here so the client gets plain strings.
  const posts: BrowserPost[] = getAllPosts().map((p) => ({ ...p, date: formatDate(p.date) }));
  const startHere = START_HERE.map((slug) => posts.find((p) => p.slug === slug)).filter(
    (p): p is BrowserPost => Boolean(p),
  );

  return (
    <main>
      <PageHead
        eyebrow="Insurance Blog"
        title="The MisInsured Blog"
        lede="News, commentary, and consumer-rights coverage of the insurance industry."
        photo={{ src: "/images/kathleen-doorway.jpg", alt: "Kathleen DeFever standing in a doorway", layout: "cover", focus: "50% 40%" }}
      />
      <section className="blog-listing">
        {posts.length === 0 ? (
          <p style={{ textAlign: "center", color: "var(--muted)" }}>No posts yet.</p>
        ) : (
          <BlogBrowser posts={posts} startHere={startHere} />
        )}
      </section>
    </main>
  );
}
