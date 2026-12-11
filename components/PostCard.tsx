import Link from "next/link";
import LineArt from "./LineArt";
import { topicInfo, type TopicId } from "@/lib/topics";

export default function PostCard({
  href,
  image,
  date,
  title,
  topic,
  external = false,
}: {
  href: string;
  image?: string;
  date: string;
  title: string;
  topic?: TopicId;
  external?: boolean;
}) {
  const t = topic ? topicInfo(topic) : null;
  const inner = (
    <>
      {image ? (
        <div className="brand-photo light" style={{ aspectRatio: "4/3" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" loading="lazy" />
        </div>
      ) : t ? (
        // Most legacy posts lost their photos when the old site went down, so they get a topic cover.
        <div className={`brand-photo topic-cover tc-${t.id}`} style={{ aspectRatio: "4/3" }}>
          <LineArt name={t.art} />
        </div>
      ) : (
        <div className="brand-photo noimg" style={{ aspectRatio: "4/3" }}>
          <span className="noimg-mark" aria-hidden="true">
            &ldquo;
          </span>
        </div>
      )}
      <div className="post-body">
        <div className="post-date">
          {date}
          {t ? <span className="post-topic">{t.label}</span> : null}
        </div>
        <div className="post-title">{title}</div>
      </div>
    </>
  );

  if (external) {
    return (
      <a className="post-card" href={href} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }

  return (
    <Link className="post-card" href={href}>
      {inner}
    </Link>
  );
}
