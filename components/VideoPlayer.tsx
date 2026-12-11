"use client";

import { useState } from "react";

export type VideoSource =
  | { kind: "youtube"; id: string; title: string; poster?: string }
  | { kind: "file"; src: string; title: string; poster?: string };

/**
 * Click-to-play video. YouTube embeds load only after the click, so the page stays fast
 * and no YouTube cookies are set for visitors who never press play.
 */
export default function VideoPlayer({ video }: { video: VideoSource }) {
  const [playing, setPlaying] = useState(false);

  if (video.kind === "file") {
    return (
      <div className="video-frame">
        <video src={video.src} poster={video.poster} controls playsInline preload="metadata" title={video.title} />
      </div>
    );
  }

  if (playing) {
    return (
      <div className="video-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  const poster = video.poster ?? `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`;
  return (
    <button
      type="button"
      className="video-frame video-poster"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${video.title}`}
      style={{ backgroundImage: `url(${poster})` }}
    >
      <span className="playbtn" aria-hidden="true" />
    </button>
  );
}
