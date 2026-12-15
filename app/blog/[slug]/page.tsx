import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { CRUMB } from "@/lib/site";
import { topicInfo } from "@/lib/topics";
import { getAllPosts, getPost, formatDate } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main>
      <PageHead
        crumbs={[CRUMB.resources]}
        current="Article"
        article
        title={post.title}
        meta={
          <>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="post-topic">{topicInfo(post.topic).label}</span>
          </>
        }
      />

      {post.image ? (
        <div className="article-cover">
          <div className="brand-photo light">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.image} alt={post.title} />
          </div>
        </div>
      ) : null}

      <article className="article-body">
        <MDXRemote source={post.content} />
      </article>

      <div className="article-foot">
        <div className="ctabox">
          <div>
            <h3>Need help with an insurance issue?</h3>
            <p>MisInsured connects you with the right licensed expert, free of charge.</p>
          </div>
          <Link href="/contact" className="btn on-dark">
            Contact Us &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
