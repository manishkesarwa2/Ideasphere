"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import type { Pillar } from "@/data/site";

type Example = { title: string; body: string; stack: string };

/**
 * Accessible tabbed overview of the practices (WAI-ARIA tabs pattern).
 * All panels are server-rendered, so content is crawlable; only one is visible.
 */
export default function PracticeTabs({
  pillars,
  examples,
}: {
  pillars: Pillar[];
  examples: Record<string, Example[]>;
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % pillars.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + pillars.length) % pillars.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = pillars.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div role="tablist" aria-orientation="vertical" aria-label="Practices" className="grid grid-cols-3 gap-2 lg:col-span-4 lg:flex lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-navy-200 lg:pb-0">
        {pillars.map((p, i) => {
          const selected = i === active;
          return (
            <button
              key={p.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`group rounded-lg border px-3 py-3 text-left transition lg:rounded-none lg:border-0 lg:border-b lg:border-navy-200 lg:px-0 lg:py-6 ${
                selected ? "border-navy-900 bg-navy-900 text-white lg:bg-transparent lg:text-navy-950" : "border-navy-200 text-navy-500 hover:text-navy-900"
              }`}
            >
              <span className="flex items-baseline gap-2 sm:gap-4">
                <span className={`hidden font-mono text-xs sm:inline ${selected ? "text-electric-300 lg:text-electric-600" : "text-navy-400"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] font-medium tracking-tight sm:text-base lg:text-2xl">
                  <span className="sm:hidden">{p.verb}</span>
                  <span className="hidden sm:inline">{p.shortName}</span>
                </span>
                <Icon
                  name="arrow-right"
                  className={`ml-auto hidden h-5 w-5 transition lg:block ${selected ? "translate-x-0 opacity-100 text-electric-600" : "-translate-x-2 opacity-0"}`}
                />
              </span>
            </button>
          );
        })}
      </div>

      {pillars.map((p, i) => (
        <div
          key={p.slug}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="lg:col-span-8 focus:outline-none"
        >
          <article className="rounded-2xl bg-white p-7 ring-1 ring-navy-100 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-navy-400">{p.name}</p>
            <h3 className="mt-4 text-2xl font-medium leading-snug tracking-[-0.02em] text-navy-950 sm:text-[2rem]">{p.keyMessage}</h3>
            <p className="mt-4 max-w-2xl leading-relaxed text-navy-600">{p.summary}</p>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-navy-400">What we deliver</h4>
                <ul className="mt-4 divide-y divide-navy-100 border-y border-navy-100 text-[15px] text-navy-800">
                  {p.services.map((s) => (
                    <li key={s.title} className="py-2.5">
                      {s.title}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-navy-400">For example</h4>
                <ul className="mt-4 space-y-5">
                  {examples[p.slug].map((ex) => (
                    <li key={ex.title}>
                      <p className="font-medium text-navy-950">{ex.title}</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-navy-600">{ex.body}</p>
                      <p className="mt-1.5 font-mono text-[11px] text-navy-400">{ex.stack}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-navy-100 pt-6">
              <Link
                href={`/solutions/${p.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
              >
                Explore {p.shortName}
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
              <Link href={`/contact?service=${p.serviceValue}`} className="text-sm font-semibold text-navy-800 underline decoration-navy-200 underline-offset-4 hover:decoration-electric-500">
                {p.cta}
              </Link>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}
