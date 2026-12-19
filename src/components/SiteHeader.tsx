"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SocialCircles } from "@/components/Social";

/**
 * Header used on every page except the homepage (same as the live site).
 * Desktop (>=800px): socials left, logo centre, CONTACT right, PROJECTS below.
 * Mobile: logo + burger; the burger opens a full-screen grey menu.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <header className="relative z-30 text-white">
      {/* Desktop */}
      <div className="relative hidden flex-col items-center pb-[2px] pt-px min-[800px]:flex" style={{ paddingInline: "max(4vw, calc((100vw - 1400px) / 2))" }}>
        <Link href="/" aria-label="Attuned Films home" className="relative block aspect-[2/1] w-[min(490px,46vw)]">
          <Image src="/images/site/header-logo-white.png" alt="Attuned Films." fill priority sizes="490px" className="object-contain" />
        </Link>
        <nav aria-label="Main" className="mt-[6.5vw]">
          <Link href="/projects" className="block font-[family-name:var(--font-head)] text-[length:var(--fs-h1)] leading-[1.6] tracking-[0.71em]" style={{ padding: "0.1em 0" }}>
            PROJECTS
          </Link>
        </nav>
        <div className="absolute top-1/2 -translate-y-1/2" style={{ left: "max(4vw, calc((100vw - 1400px) / 2))" }}>
          <SocialCircles size={50} gap="2.1vw" />
        </div>
        <div className="absolute top-1/2 -translate-y-1/2" style={{ right: "max(4vw, calc((100vw - 1400px) / 2))" }}>
          <Link href="/contact" className="btn-line font-[family-name:var(--font-btn)] text-[14.272px] font-medium tracking-[0.02em]" style={{ padding: "20.8px 51.2px" }}>
            CONTACT
          </Link>
        </div>
      </div>

      {/* Mobile */}
      <div className="relative flex items-center justify-center p-[6vw] min-[800px]:hidden">
        <Link href="/" aria-label="Attuned Films home" className="relative z-50 block h-[102px] w-[204px]" onClick={() => setOpen(false)}>
          <Image src="/images/site/header-logo-white.png" alt="Attuned Films." fill priority sizes="204px" className="object-contain" />
        </Link>
        <button
          type="button"
          aria-label={open ? "Close Menu" : "Open Menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className={`absolute right-[6vw] top-1/2 z-50 h-[37px] w-[47px] -translate-y-1/2 px-[6px] py-px ${open ? "text-black" : "text-white"}`}
        >
          {open ? (
            <svg viewBox="0 0 24 24" className="mx-auto h-[28px] w-[28px]" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M2 2l20 20M22 2L2 22" />
            </svg>
          ) : (
            <span className="flex h-full flex-col justify-between py-[8px]" aria-hidden>
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
          )}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-40 flex flex-col items-center bg-[var(--grey)] text-black min-[800px]:hidden" style={{ paddingTop: "calc(12vw + 102px)" }}>
          <nav aria-label="Mobile" className="flex flex-1 items-center">
            <Link href="/projects" onClick={() => setOpen(false)} className="font-[family-name:var(--font-head)] tracking-[0.437em]" style={{ fontSize: "calc(1rem + 1.646 * var(--u))" }}>
              PROJECTS
            </Link>
          </nav>
          <SocialCircles size={45} gap="15px" className="text-black" />
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-line mb-[23px] mt-[54px] font-[family-name:var(--font-btn)] text-[19.2px] font-medium tracking-[0.02em] text-[var(--ink)]" style={{ padding: "20.8px 51.2px" }}>
            CONTACT
          </Link>
        </div>
      )}
    </header>
  );
}
