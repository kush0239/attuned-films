"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Click-to-load YouTube player styled like YouTube's own embed
 * (poster, title bar, red play button). The real player only loads on click,
 * so pages stay fast and nothing breaks if YouTube is slow.
 */
export function YouTube({ id, title, vertical = false }: { id: string; title: string; vertical?: boolean }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`relative w-full overflow-hidden bg-black ${vertical ? "aspect-[9/16]" : "aspect-video"}`}>
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full cursor-pointer" aria-label={`Play video: ${title}`}>
          <Image src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`} alt="" fill sizes="(min-width: 768px) 70vw, 100vw" className="object-cover" />
          <span className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/60 to-transparent px-4 pb-8 pt-3 text-left font-[Roboto,Arial,sans-serif] text-[clamp(12px,1.25vw,18px)] font-normal leading-tight text-white">
            <span className="line-clamp-1">{title}</span>
          </span>
          <svg viewBox="0 0 68 48" className="absolute left-1/2 top-1/2 h-[48px] w-[68px] -translate-x-1/2 -translate-y-1/2" aria-hidden>
            <path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.3.3 34 .3 34 .3S12.7.3 7.4 1.7a8.5 8.5 0 0 0-6 6C0 13 0 24 0 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.7 47.7 34 47.7 34 47.7s21.3 0 26.6-1.4a8.5 8.5 0 0 0 6-6C68 35 68 24 68 24s0-11-1.5-16.3z" className="fill-[#212121] opacity-80 transition group-hover:fill-[#f00] group-hover:opacity-100" />
            <path d="M45 24 27 14v20" fill="#fff" />
          </svg>
        </button>
      )}
    </div>
  );
}

/** Vimeo embed (loads lazily when scrolled near). */
export function Vimeo({ id, title }: { id: string; title: string }) {
  return (
    <div className="relative aspect-video w-full bg-black">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://player.vimeo.com/video/${id}?dnt=1`}
        title={title}
        loading="lazy"
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
