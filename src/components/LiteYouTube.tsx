"use client";

import { useState } from "react";

/**
 * Shows a thumbnail and only loads the (heavy) YouTube player after a click.
 * Uses the privacy-enhanced youtube-nocookie.com domain.
 */
export function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="aspect-video w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full overflow-hidden bg-ink"
      aria-label={`Play video: ${title}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- remote thumbnail, no optimizer in a static export */}
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="size-full object-cover opacity-80 transition group-hover:scale-105 group-hover:opacity-100"
      />
      <span className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-kelly text-ink shadow-xl transition group-hover:scale-110">
        <svg viewBox="0 0 24 24" className="ml-1 size-8" fill="currentColor" aria-hidden>
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
}
