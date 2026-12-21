"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

export type HeroSlide = {
  id: string;
  label: string;
  /** Short description shown under the slide tab, so all offers are visible at once. */
  hint?: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  /** Path under /public. Falls back to a branded backdrop when missing. */
  image?: string;
  alt?: string;
};

const DURATION = 7000;

/**
 * Full-bleed hero carousel with text over imagery.
 * - Auto-advances, pauses on hover/focus, and has an explicit pause control
 * - Never auto-advances with prefers-reduced-motion
 * - Tabs double as progress indicators; swipe supported on touch
 */
export default function HeroCarousel({ slides, kicker }: { slides: HeroSlide[]; kicker?: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length]);

  const running = !paused && !hovered && !reduced;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => go(index + 1), DURATION);
    return () => window.clearTimeout(t);
  }, [index, running, go]);

  return (
    <div
      className="relative isolate overflow-hidden bg-navy-950"
      role="region"
      aria-roledescription="carousel"
      aria-label="What Ideasphere does"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {/* Slides */}
      <div className="relative min-h-[max(600px,calc(100svh-4.5rem))] sm:min-h-[640px] lg:h-[min(86vh,780px)] lg:min-h-[640px]">
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={s.id}
              id={`hero-slide-${s.id}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.label}`}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              {s.image ? (
                <Image
                  src={s.image}
                  alt={s.alt || ""}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className={`object-cover transition-transform duration-[8000ms] ease-out ${active && !reduced ? "scale-105" : "scale-100"}`}
                />
              ) : (
                <div aria-hidden="true" className="absolute inset-0" style={{ background: fallbacks[i % fallbacks.length] }} />
              )}
              {/* Brand duotone: tints every photo in the blue / violet palette */}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-electric-600 via-violet-600 to-cyan-500 opacity-60 mix-blend-color" />
              <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(50% 60% at 85% 15%, rgba(124,77,255,0.35) 0%, transparent 70%), radial-gradient(40% 50% at 100% 100%, rgba(34,211,238,0.18) 0%, transparent 70%)" }} />
              {/* Legibility overlays */}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-950 from-[38%] via-navy-950/75 via-[62%] to-navy-950/50 md:hidden" />
              <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-navy-950/95 via-navy-950/70 to-navy-950/10 md:block" />
              <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40 md:block" />

              <div className="container-site relative flex h-full flex-col justify-end pb-28 pt-20 sm:pb-48 lg:justify-center lg:pb-28">
                {kicker ? (
                  <p aria-hidden="true" className="flex max-w-full items-baseline gap-2.5 self-start text-sm font-medium leading-snug text-white/90 sm:inline-flex sm:items-center sm:rounded-full sm:border sm:border-white/20 sm:bg-navy-950/40 sm:px-3.5 sm:py-1.5 sm:backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 shrink-0 translate-y-[-1px] rounded-full bg-electric-400" />
                    {kicker}
                  </p>
                ) : (
                  <p className="eyebrow text-electric-200">
                    {String(i + 1).padStart(2, "0")} / {s.label}
                  </p>
                )}
                <p className="mt-5 max-w-[14ch] text-[2.6rem] min-[380px]:text-[2.9rem] font-medium leading-[1] tracking-[-0.04em] text-white sm:text-7xl lg:text-[6rem]">
                  {s.title}
                </p>
                <p className="mt-5 max-w-md text-[17px] leading-relaxed text-navy-100 sm:text-xl">{s.body}</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={s.cta.href}
                    tabIndex={active ? 0 : -1}
                    className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-6 py-3.5 text-[15px] font-semibold text-navy-950 transition hover:bg-mist-100"
                  >
                    {s.cta.label}
                    <Icon name="arrow-right" className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/contact"
                    tabIndex={active ? 0 : -1}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-lg border border-white/25 bg-white/[0.08] px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/[0.14]"
                  >
                    Let&apos;s Talk
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="container-site flex items-center gap-4 pb-4 sm:pb-6">
          <div role="tablist" aria-label="Choose a slide" className="grid flex-1 grid-cols-3 gap-3 sm:gap-6">
            {slides.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`hero-slide-${s.id}`}
                  onClick={() => go(i)}
                  className="group flex flex-col justify-start py-2 text-left"
                >
                  <span className="relative block h-[2px] overflow-hidden rounded bg-white/20">
                    <span
                      key={`${index}-${running}`}
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-electric-300 via-violet-300 to-cyan-300"
                      style={{
                        width: active ? "100%" : "0%",
                        opacity: active ? 1 : 0.35,
                        animation: active && running ? `hero-progress ${DURATION}ms linear forwards` : undefined,
                      }}
                    />
                  </span>
                  <span className={`mt-3 block font-mono text-xs uppercase tracking-[0.1em] transition sm:text-xs ${active ? "text-white" : "text-navy-300 group-hover:text-white"}`}>
                    {s.label}
                  </span>
                  {s.hint && (
                    <span className={`mt-1 hidden text-sm leading-snug transition sm:block ${active ? "text-navy-100" : "text-navy-300 group-hover:text-navy-100"}`}>
                      {s.hint}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="mb-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/[0.08] text-white backdrop-blur-md transition hover:border-white/60"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          >
            {paused ? (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Branded backdrops used until photography is added. */
const fallbacks = [
  "radial-gradient(60% 70% at 80% 30%, rgba(124,77,255,0.35) 0%, transparent 60%), radial-gradient(50% 60% at 60% 90%, rgba(59,100,255,0.25) 0%, transparent 60%), #0a1028",
  "radial-gradient(60% 70% at 85% 20%, rgba(59,100,255,0.4) 0%, transparent 60%), radial-gradient(40% 50% at 70% 80%, rgba(34,211,238,0.18) 0%, transparent 60%), #0a1028",
  "radial-gradient(60% 70% at 75% 40%, rgba(34,211,238,0.25) 0%, transparent 60%), radial-gradient(50% 60% at 95% 90%, rgba(124,77,255,0.25) 0%, transparent 60%), #0a1028",
];
