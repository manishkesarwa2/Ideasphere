import Link from "next/link";
import Icon from "@/components/ui/Icon";
import type { WorkItem } from "@/data/site";
import { pillars } from "@/data/site";

export default function WorkCard({ item, featured = false }: { item: WorkItem; featured?: boolean }) {
  if (item.placeholder) {
    return (
      <article className="flex h-full flex-col rounded-2xl border border-dashed border-navy-200 bg-mist-50 p-7">
        <p className="inline-flex w-fit items-center rounded-md bg-amber-100 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-amber-800">
          Placeholder · awaiting verified case study
        </p>
        <h3 className="mt-5 text-xl font-medium tracking-tight text-navy-900">
          {item.name}: {item.category}
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-navy-500">{item.summary}</p>
        <p className="mt-6 text-sm font-medium text-navy-400">Client engagement</p>
      </article>
    );
  }

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-900 p-7 text-white ${
        featured ? "sm:p-10" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 70% at 100% 0%, rgba(59,100,255,0.16) 0%, transparent 70%)" }}
      />
      <div className="relative flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md border border-white/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-navy-100">
            {item.type === "internal-venture" ? "Internal venture · built by Ideasphere" : "Client engagement"}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-navy-300">{item.category}</span>
        </div>
        <h3 className={`mt-8 font-medium tracking-[-0.03em] ${featured ? "text-4xl sm:text-5xl" : "text-2xl"}`}>{item.name}</h3>
        <p className={`mt-4 max-w-2xl leading-relaxed text-navy-100 ${featured ? "text-lg" : ""}`}>{item.summary}</p>
        {item.capabilities.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Capabilities used">
            {item.capabilities.map((c) => (
              <li key={c} className="rounded-md bg-white/[0.06] px-2.5 py-1 text-xs text-navy-100">
                {c}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8 text-sm">
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-white underline-offset-4 hover:underline"
            >
              Visit {item.name}
              <Icon name="arrow-up-right" className="h-4 w-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {item.pillars.map((slug) => {
            const p = pillars.find((x) => x.slug === slug)!;
            return (
              <Link key={slug} href={`/solutions/${slug}`} className="text-navy-200 hover:text-white">
                {p.shortName}
              </Link>
            );
          })}
        </div>
      </div>
    </article>
  );
}
