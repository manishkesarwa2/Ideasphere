import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQ from "@/components/ui/FAQ";
import JsonLd from "@/components/ui/JsonLd";
import PracticeTabs from "@/components/sections/PracticeTabs";
import HeroCarousel, { type HeroSlide } from "@/components/sections/HeroCarousel";
import CTASection from "@/components/sections/CTASection";
import WorkCard from "@/components/sections/WorkCard";
import {
  audiences,
  capabilities,
  challenges,
  company,
  comparison,
  pillars,
  startingPoints,
  useCases,
  verifiedStats,
  work,
} from "@/data/site";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ideasphere | AI Automation, Product Development & Growth Studio",
  description:
    "Ideasphere helps businesses build AI-powered digital products, automate operations and acquire customers. AI automation, SaaS and product development, and B2B and B2C marketing under one roof.",
  path: "/",
  absoluteTitle: true,
});

/** Hero photos are Unsplash-licensed (see public/hero/CREDITS.md). TODO(content): swap for own team photography. */
/** Always-visible positioning line: what we are and who we serve, before any slide changes. */
const heroKicker = "AI, product & growth partner for startups, SaaS & SMBs";

const heroSlides: HeroSlide[] = [
  {
    id: "build",
    label: "Build",
    hint: "AI products & software",
    title: "Ideas into intelligent products.",
    body: "SaaS, AI apps and MVPs, designed and built to launch fast and scale.",
    cta: { label: "Build Your Product", href: "/solutions/product-development" },
    image: "/hero/build.jpg",
    alt: "Two developers reviewing code together on a laptop",
  },
  {
    id: "automate",
    label: "Automate",
    hint: "AI agents & workflows",
    title: "Automate what slows you down.",
    body: "AI agents and workflows that connect your tools and give your team hours back.",
    cta: { label: "Automate Your Business", href: "/solutions/ai-automation" },
    image: "/hero/automate.jpg",
    alt: "Engineer working at a computer inside an automated production cell",
  },
  {
    id: "grow",
    label: "Grow",
    hint: "B2B & consumer marketing",
    title: "Turn attention into customers.",
    body: "Growth marketing for B2B pipelines and consumer brands, measured in revenue.",
    cta: { label: "Grow Your Business", href: "/solutions/growth-marketing" },
    image: "/hero/grow.jpg",
    alt: "Team meeting around a table reviewing a presentation",
  },
];

/** Drop image paths that don't exist yet so the carousel uses its branded backdrop. */
function withAvailableImages(slides: HeroSlide[]) {
  return slides.map((s) =>
    s.image && fs.existsSync(path.join(process.cwd(), "public", s.image)) ? s : { ...s, image: undefined }
  );
}

/** The homepage table keeps the four rows that matter most; the full list lives on About. */
const compareRows = comparison.filter((r) => r.label !== "After launch");

const homeFaqs = [
  {
    q: "What does Ideasphere do?",
    a: "Ideasphere is an AI-powered business transformation and growth studio. We build digital products, automate operations with AI and help businesses win customers, through three practices: AI Automation, Product Development and Growth Marketing.",
  },
  {
    q: "Who does Ideasphere work with?",
    a: "We work with founders building new products, SaaS companies, small and medium businesses adopting AI, established businesses pursuing digital transformation, B2B companies seeking predictable lead generation, and consumer brands looking to scale digitally.",
  },
  {
    q: "How do engagements start?",
    a: "Every engagement starts with a conversation about your business challenge. We then run a short discovery, recommend a plan with scope and timeline, and agree on the outcomes we will measure before any build or campaign begins.",
  },
];

export default function HomePage() {
  const featured = work.find((w) => w.type === "internal-venture");
  const clientWork = work.filter((w) => w.type === "client" && !w.placeholder).slice(0, 1);

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* Hero -------------------------------------------------------------- */}
      <section className="relative" aria-labelledby="hero-title">
        <h1 id="hero-title" className="sr-only">
          Ideasphere: the AI, product and growth partner for startups, SaaS companies and SMBs
        </h1>
        <HeroCarousel kicker={heroKicker} slides={withAvailableImages(heroSlides)} />
      </section>

      {/* Capabilities ------------------------------------------------------- */}
      <section className="bg-navy-950" aria-labelledby="capabilities-title">
        <div className="container-site border-t border-white/10 py-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <h2 id="capabilities-title" className="eyebrow text-navy-400 lg:col-span-3">
              Capabilities under one roof
            </h2>
            <ul className="flex flex-wrap gap-2 text-sm text-navy-100 lg:col-span-9 lg:gap-2.5">
              {capabilities.flatMap((c) => c.items.slice(0, 2)).map((item) => (
                <li key={item} className="glass-dark flex items-center gap-2 rounded-full px-3.5 py-1.5 shadow-none">
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-electric-300 to-violet-300" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {verifiedStats.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {verifiedStats.map((s) => (
                <div key={s.label}>
                  <dt className="text-sm text-navy-200">{s.label}</dt>
                  <dd className="text-4xl font-medium tracking-tight text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {/* What we do ---------------------------------------------------------- */}
      <section id="solutions" className="section scroll-mt-20 bg-aurora-light" aria-labelledby="what-we-do-title">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              id="what-we-do-title"
              tone="light"
              index="01"
              eyebrow="What we do"
              title={
                <>
                  Three practices. <span className="text-gradient-dark">One team.</span>
                </>
              }
            />
            <p className="text-lg leading-relaxed text-navy-600 lg:col-span-4">
              Use one, or all three. One team, accountable for the result.
            </p>
          </div>
          <div className="mt-14">
            <PracticeTabs pillars={pillars} examples={useCases} />
          </div>
        </div>
      </section>

      {/* Problems + who we help ------------------------------------------- */}
      <section className="section bg-white" aria-labelledby="challenges-title">
        <div className="container-site">
          <SectionHeading
            id="challenges-title"
            tone="light"
            index="02"
            eyebrow="Is this you?"
            title={
              <>
                Sound familiar? <span className="text-gradient-dark">We fix that.</span>
              </>
            }
          />
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Who we work with">
            {audiences.map((a) => (
              <li key={a.title}>
                <Link
                  href={a.href}
                  className="inline-flex items-center rounded-full border border-navy-200 px-3.5 py-1.5 text-sm font-medium text-navy-700 transition hover:border-electric-400 hover:text-navy-950"
                >
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {challenges.map((c, i) => {
              const p = pillars.find((x) => x.slug === c.pillar)!;
              return (
                <Reveal as="li" key={c.title} delay={i * 40}>
                  <Link href={`/solutions/${p.slug}`} className="glass-light group flex h-full items-start gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5 sm:flex-col sm:gap-0 sm:p-6">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500 to-violet-500 text-white">
                      <Icon name={c.icon} className="h-5 w-5" />
                    </span>
                    <span className="flex flex-1 flex-col sm:mt-5">
                      <span className="text-lg font-medium leading-snug tracking-tight text-navy-950">{c.title}</span>
                      <span className="mt-1 text-[15px] leading-relaxed text-navy-600">{c.fix}</span>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-electric-700 sm:pt-5">
                        {p.shortName}
                        <Icon name="arrow-right" className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Ways to start ------------------------------------------------------- */}
      <section className="section bg-aurora-light" aria-labelledby="start-title">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              id="start-title"
              tone="light"
              index="03"
              eyebrow="Ways to start"
              title={
                <>
                  Start small. <span className="text-gradient-dark">Prove value fast.</span>
                </>
              }
            />
            <p className="text-lg leading-relaxed text-navy-600 lg:col-span-4">
              Fixed scope, fixed time, a useful result.
            </p>
          </div>
          <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0" aria-label="Ways to start (swipe for more)">
            {startingPoints.map((sp, i) => (
              <Reveal as="li" key={sp.name} delay={i * 80} className="flex w-[85%] shrink-0 snap-start flex-col glass-light rounded-2xl p-7 sm:w-[60%] lg:w-auto lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-electric-600">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-md bg-mist-100 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-navy-600">{sp.duration}</span>
                </div>
                <h3 className="mt-6 text-2xl font-medium tracking-tight text-navy-950">{sp.name}</h3>
                <p className="mt-2 text-sm text-navy-500">{sp.for}</p>
                <ul className="mt-6 space-y-2 border-t border-navy-100 pt-5 text-[15px] text-navy-800">
                  {sp.outputs.map((o) => (
                    <li key={o} className="flex gap-2.5">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" />
                      {o}
                    </li>
                  ))}
                </ul>
                <Link href={sp.href} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-950 underline decoration-navy-200 underline-offset-4 hover:decoration-electric-500">
                  Ask about the {sp.name}
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </Reveal>
            ))}
          </ul>
          <p className="mt-2 text-sm text-navy-400 lg:hidden" aria-hidden="true">Swipe to see all three →</p>
          <p className="mt-6 text-navy-500 lg:mt-8">
            Bigger project in mind?{" "}
            <Link href="/how-we-work" className="font-semibold text-navy-900 underline decoration-navy-200 underline-offset-4 hover:decoration-electric-500">
              See how we work
            </Link>
          </p>
        </div>
      </section>

      {/* Why Ideasphere ------------------------------------------------------ */}
      <section className="section relative overflow-hidden bg-aurora" aria-labelledby="why-title">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-site relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              id="why-title"
              index="04"
              eyebrow="Why Ideasphere"
              title={
                <>
                  Not a dev shop. Not an agency. <span className="text-gradient">A growth partner.</span>
                </>
              }
            />
            <p className="text-lg leading-relaxed text-navy-200 lg:col-span-4">
              One team that builds and sells, accountable for the outcome.
            </p>
          </div>

          {/* Mobile: one card per aspect, Ideasphere first */}
          <dl className="mt-10 divide-y divide-white/10 border-y border-white/10 md:hidden">
            {compareRows.map((row) => (
              <div key={row.label} className="py-6">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-navy-400">{row.label}</dt>
                <dd className="mt-3 rounded-lg bg-white/[0.06] px-4 py-3">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-electric-300">Ideasphere</span>
                  <span className="mt-1 block text-base font-medium text-white">{row.us}</span>
                </dd>
                <dd className="mt-3 grid grid-cols-2 gap-4 px-1 text-sm text-navy-300">
                  <span>
                    <span className="block text-xs text-navy-500">Dev agency</span>
                    {row.dev}
                  </span>
                  <span>
                    <span className="block text-xs text-navy-500">Marketing agency</span>
                    {row.marketing}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-14 hidden md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">How Ideasphere compares with a typical development agency and a typical marketing agency</caption>
              <thead>
                <tr className="border-b border-white/15 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <th scope="col" className="w-[20%] py-4 pr-6 font-medium text-navy-400"><span className="sr-only">Aspect</span></th>
                  <th scope="col" className="w-[24%] py-4 pr-6 font-medium text-navy-400">Typical dev agency</th>
                  <th scope="col" className="w-[24%] py-4 pr-6 font-medium text-navy-400">Typical marketing agency</th>
                  <th scope="col" className="w-[32%] rounded-t-xl bg-white/[0.05] px-6 py-4 font-medium text-electric-300">Ideasphere</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row, i) => (
                  <tr key={row.label} className="border-b border-white/10">
                    <th scope="row" className="py-5 pr-6 align-top text-sm font-medium text-white">{row.label}</th>
                    <td className="py-5 pr-6 align-top text-[15px] text-navy-300">{row.dev}</td>
                    <td className="py-5 pr-6 align-top text-[15px] text-navy-300">{row.marketing}</td>
                    <td className={`bg-white/[0.05] px-6 py-5 align-top text-[15px] font-medium text-white ${i === compareRows.length - 1 ? "rounded-b-xl" : ""}`}>
                      {row.us}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Featured work ------------------------------------------------------- */}
      <section className="section bg-navy-950 pt-0" aria-labelledby="work-title">
        <div className="container-site">
          <div className="grid gap-8 border-t border-white/10 pt-20 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              id="work-title"
              index="05"
              eyebrow="Featured work"
              title={"Products we've built."}
            />
            <p className="text-lg leading-relaxed text-navy-200 lg:col-span-4">
              Our own ventures and client products, live today.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-5">
            {featured && (
              <Reveal className={clientWork.length ? "lg:col-span-3" : "lg:col-span-5"}>
                <WorkCard item={featured} featured />
              </Reveal>
            )}
            {clientWork.map((w, i) => (
              <Reveal key={w.slug} delay={80 * (i + 1)} className="lg:col-span-2">
                <WorkCard item={w} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ ----------------------------------------------------------------- */}
      <section className="section bg-aurora-light" aria-labelledby="faq-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" tone="light" index="06" eyebrow="In brief" title="Common questions" />
          </div>
          <div className="lg:col-span-8">
            <FAQ items={homeFaqs} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
