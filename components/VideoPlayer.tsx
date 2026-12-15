"use client";

import { useEffect, useRef, useState } from "react";

export type VideoSource =
  | { kind: "youtube"; id: string; title: string; poster?: string }
  | { kind: "file"; src: string; title: string; poster?: string };

export default function VideoPlayer({ video }: { video: VideoSource }) {
  return video.kind === "file" ? (
    <FileVideo video={video} />
  ) : (
    <YouTubeVideo video={video} />
  );
}

const fmt = (s: number) => {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

/**
 * Self-hosted video with its own controls. It plays (muted, as browsers require for autoplay)
 * once half of it is on screen and pauses when it scrolls away. If the visitor pauses it
 * themselves it stays paused; with reduced motion turned on it never starts by itself.
 */
function FileVideo({
  video,
}: {
  video: Extract<VideoSource, { kind: "file" }>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const vidRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const idleTimer = useRef<number | undefined>(undefined);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const v = vidRef.current;
    if (!wrap || !v) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5) {
          if (!reduce && !userPaused.current && v.paused)
            v.play().catch(() => {});
        } else if (entry.intersectionRatio < 0.25 && !v.paused) {
          v.pause();
        }
      },
      { threshold: [0, 0.25, 0.5] },
    );
    io.observe(wrap);
    return () => {
      io.disconnect();
      window.clearTimeout(idleTimer.current);
    };
  }, []);

  const wake = () => {
    setIdle(false);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setIdle(true), 2500);
  };

  const toggle = () => {
    const v = vidRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
    wake();
  };

  const toggleMute = () => {
    const v = vidRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    }
  };

  const fullscreen = () => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  };

  const pct = duration ? (time / duration) * 100 : 0;
  const cls = ["vp", playing && "is-playing", playing && idle && "is-idle"]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="vp-wrap">
      <div
        ref={wrapRef}
        className={cls}
        onPointerMove={wake}
        onFocusCapture={wake}
      >
        <video
          ref={vidRef}
          src={video.src}
          poster={video.poster}
          muted
          playsInline
          preload="metadata"
          title={video.title}
          onClick={toggle}
          onPlay={() => {
            setPlaying(true);
            wake();
          }}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => {
            setTime(e.currentTarget.currentTime);
            // metadata can load before hydration, so pick the length up here too
            setDuration(e.currentTarget.duration);
          }}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onEnded={() => {
            userPaused.current = true;
          }}
        />

        <button
          type="button"
          className="vp-big"
          onClick={toggle}
          aria-label={`Play video: ${video.title}`}
          tabIndex={playing ? -1 : 0}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.5v13l11-6.5z" />
          </svg>
        </button>

        {playing && muted ? (
          <button type="button" className="vp-sound" onClick={toggleMute}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9v6h4l5 4V5L8 9H4z" />
              <path d="M16.5 8.5l5 7M21.5 8.5l-5 7" className="stroke" />
            </svg>
            Sound on
          </button>
        ) : null}

        <div className="vp-bar">
          <button
            type="button"
            className="vp-btn"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            )}
          </button>
          <input
            type="range"
            className="vp-range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={time}
            aria-label="Seek"
            style={{ "--p": `${pct}%` } as React.CSSProperties}
            onChange={(e) => {
              const v = vidRef.current;
              if (v) v.currentTime = Number(e.target.value);
              setTime(Number(e.target.value));
            }}
          />
          <span className="vp-time">
            {fmt(time)} / {fmt(duration)}
          </span>
          <button
            type="button"
            className="vp-btn"
            onClick={toggleMute}
            aria-label={muted ? "Unmute" : "Mute"}
          >
            {muted ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9v6h4l5 4V5L8 9H4z" />
                <path d="M16.5 8.5l5 7M21.5 8.5l-5 7" className="stroke" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9v6h4l5 4V5L8 9H4z" />
                <path
                  d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"
                  className="stroke"
                />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="vp-btn"
            onClick={fullscreen}
            aria-label="Full screen"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
                className="stroke"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

/** YouTube embeds load only after the click, so no YouTube cookies are set for visitors who never press play. */
function YouTubeVideo({
  video,
}: {
  video: Extract<VideoSource, { kind: "youtube" }>;
}) {
  const [playing, setPlaying] = useState(false);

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

  const poster =
    video.poster ?? `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`;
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
