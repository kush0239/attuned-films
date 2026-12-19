"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

type Img = { src: string; width: number; height: number };

/**
 * Horizontal gallery reel with arrows (Squarespace "Gallery Reel").
 * Images keep their shape and sit edge to edge; the current one is centred
 * and the reel loops forever.
 */
export function GalleryReel({ images, alt }: { images: Img[]; alt: string }) {
  const n = images.length;
  const viewport = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  const [vw, setVw] = useState(0);
  const [index, setIndex] = useState(n); // start in the middle copy
  const [animate, setAnimate] = useState(false);

  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setH(el.clientHeight);
      setVw(el.clientWidth);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const track = [...images, ...images, ...images];
  const widths = track.map((im) => (h * im.width) / im.height);
  let offset = 0;
  for (let i = 0; i < index; i++) offset += widths[i] ?? 0;
  const x = vw / 2 - (offset + (widths[index] ?? 0) / 2);

  const go = useCallback((d: number) => {
    setAnimate(true);
    setIndex((i) => i + d);
  }, []);

  // after sliding into the first/last copy, jump back to the middle copy
  useEffect(() => {
    if (index >= n && index < 2 * n) return;
    const t = setTimeout(() => {
      setAnimate(false);
      setIndex((i) => ((i % n) + n) % n + n);
    }, 520);
    return () => clearTimeout(t);
  }, [index, n]);

  if (!n) return null;

  return (
    <section className="relative bg-white md:px-[20px]" aria-label={`${alt} gallery`}>
      <div className="h-[50vh] md:p-[4vw]">
        <div ref={viewport} className="relative h-full overflow-hidden">
          <div
            className="flex h-full"
            style={{ transform: `translateX(${x}px)`, transition: animate ? "transform 0.5s ease" : "none", visibility: h ? "visible" : "hidden" }}
          >
            {track.map((im, i) => (
              <div key={i} className="relative h-full shrink-0" style={{ width: widths[i] }}>
                <Image
                  src={im.src}
                  alt={i % n === 0 ? alt : ""}
                  fill
                  sizes="(min-width: 768px) 45vw, 80vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <button type="button" aria-label="Previous image" onClick={() => go(-1)} className="absolute left-[15px] top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center bg-white/75 p-2 text-black md:left-[15px]">
            <svg viewBox="0 0 44 18" className="w-full" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M9 1 1 9l8 8M1 9h43" /></svg>
          </button>
          <button type="button" aria-label="Next image" onClick={() => go(1)} className="absolute right-[15px] top-1/2 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center bg-white/75 p-2 text-black">
            <svg viewBox="0 0 44 18" className="w-full" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m35 1 8 8-8 8M43 9H0" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
