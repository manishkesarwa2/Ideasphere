import Link from "next/link";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQ from "@/components/ui/FAQ";
import JsonLd from "@/components/ui/JsonLd";
import PracticeTabs from "@/components/sections/PracticeTabs";
import ProcessSteps from "@/components/sections/ProcessSteps";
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

const indexKeywords: Record<string, string> = {
  "ai-automation": "AI agents · Workflow automation · CRM & support automation",
  "product-development": "SaaS · AI applications · MVPs · Modernisation",
  "b2b-marketing": "Demand generation · LinkedIn · SEO & GEO",
  "b2c-marketing": "Performance · Social · Local SEO · Retention",
};

const homeFaqs = [
  {
    q: "What does Ideasphere do?",
    a: "Ideasphere is an AI-powered business transformation and growth studio. We help businesses build digital products, adopt AI, automate operations and acquire customers through four connected practices: AI Automation & Intelligent Agents, Digital Product & Software Development, B2B Marketing & Growth, and B2C Marketing & Growth.",
  },
  {
    q: "Who does Ideasphere work with?",
    a: "We work with founders building new products, SaaS companies, small and medium businesses adopting AI, established businesses pursuing digital transformation, B2B companies seeking predictable lead generation, and consumer brands looking to scale digitally.",
  },
  {
    q: "How is Ideasphere different from a development or marketing agency?",
    a: "We bring technology and growth together. The same partner that builds your product or automates your operations can also help you reach and convert customers, so strategy, engineering and marketing are planned around one set of business outcomes.",
  },
  {
    q: "Where is Ideasphere based?",
    a: `Ideasphere (${company.legalName}) is based in ${company.city}, ${company.country}.`,
  },
  {
    q: "How do engagements start?",
    a: "Every engagement starts with a conversation about your business challenge. We then run a short discovery, recommend a plan with scope and timeline, and agree on the outcomes we will measure before any build or campaign begins.",
  },
];

export default function HomePage() {
  const featured = work.find((w) => !w.placeholder);

  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* Hero ---------------------------------------------------------------- */}
      <section className="bg-hero relative overflow-hidden" aria-labelledby="hero-title">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-site relative pt-16 sm:pt-24 lg:pt-28">
          <p className="eyebrow text-navy-300">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-400" aria-hidden="true" />
            AI-powered business transformation &amp; growth studio
          </p>
          <h1
            id="hero-title"
            className="mt-8 max-w-[15ch] text-[2.75rem] font-medium leading-[1.02] tracking-[-0.04em] text-white sm:max-w-[18ch] sm:text-7xl lg:text-[5.5rem]"
          >
            We turn ideas into <span className="text-gradient">intelligent products</span> and technology into{" "}
            <span className="text-gradient">measurable growth.</span>
          </h1>
          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-navy-200 lg:col-span-6 lg:text-xl">{company.supporting}</p>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
              <ButtonLink href="/contact" size="lg" arrow>
                Let&apos;s Talk About Your Business
              </ButtonLink>
              <ButtonLink href="#solutions" size="lg" variant="secondary">
                Explore Our Solutions
              </ButtonLink>
            </div>
          </div>

          {/* Service index */}
          <nav aria-label="Our practices" className="mt-20 border-t border-white/10 lg:mt-24">
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((p, i) => (
                <li key={p.slug} className={`border-b border-white/10 lg:border-b-0 ${i % 2 === 1 ? "sm:border-l" : ""} ${i > 0 ? "lg:border-l" : ""} sm:border-white/10`}>
                  <Link href={`/solutions/${p.slug}`} className="group block py-7 transition sm:px-6 lg:py-10 lg:first:pl-0">
                    <span className="flex items-center justify-between">
                      <span className="font-mono text-xs text-electric-300">
                        {String(i + 1).padStart(2, "0")} · {p.verb}
                      </span>
                      <Icon name="arrow-up-right" className="h-4 w-4 text-navy-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </span>
                    <span className="mt-5 block text-xl font-medium tracking-tight text-white">{p.shortName}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-navy-300">
                      {indexKeywords[p.slug]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* Capabilities ------------------------------------------------------- */}
      <section className="bg-navy-950" aria-labelledby="capabilities-title">
        <div className="container-site border-t border-white/10 py-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <h2 id="capabilities-title" className="eyebrow text-navy-400 lg:col-span-3">
              Capabilities under one roof
            </h2>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-navy-200 lg:col-span-9">
              {capabilities.flatMap((c) => c.items).map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-navy-400" aria-hidden="true" />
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
      <section id="solutions" className="section scroll-mt-20 bg-mist-50" aria-labelledby="what-we-do-title">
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
                  Four practices. <span className="text-gradient-dark">One accountable team.</span>
                </>
              }
            />
            <p className="text-lg leading-relaxed text-navy-600 lg:col-span-4">
              Build the product, automate the operation, grow the customer base. Engage one practice or combine them. Either way, you work with a single team accountable for the outcome.
            </p>
          </div>
          <div className="mt-14">
            <PracticeTabs pillars={pillars} examples={useCases} />
          </div>
        </div>
      </section>

      {/* Business challenges -------------------------------------------------- */}
      <section className="section bg-white" aria-labelledby="challenges-title">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              id="challenges-title"
              tone="light"
              index="02"
              eyebrow="Problems we solve"
              title={
                <>
                  We start with the problem, <span className="text-gradient-dark">not the technology.</span>
                </>
              }
            />
            <div className="lg:col-span-4 lg:text-right">
              <ButtonLink href="/contact" variant="outline-dark" arrow>
                Discuss Your Business Challenge
              </ButtonLink>
            </div>
          </div>
          <div className="mt-14 border-t border-navy-200">
            <div className="hidden grid-cols-12 gap-6 border-b border-navy-200 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-navy-400 md:grid">
              <span className="col-span-4">The challenge</span>
              <span className="col-span-5">How we approach it</span>
              <span className="col-span-3 text-right">Practice</span>
            </div>
            <ul>
              {challenges.map((c, i) => {
                const p = pillars.find((x) => x.slug === c.pillar)!;
                return (
                  <Reveal as="li" key={c.title} delay={i * 40} className="border-b border-navy-200">
                    <Link href={`/solutions/${p.slug}`} className="group grid gap-2 py-7 md:grid-cols-12 md:gap-6">
                      <span className="md:col-span-4">
                        <span className="block text-xl font-medium tracking-tight text-navy-950">{c.title}</span>
                        <span className="mt-1.5 block text-[15px] leading-relaxed text-navy-500">{c.body}</span>
                      </span>
                      <span className="text-[15px] leading-relaxed text-navy-800 md:col-span-5 md:pt-1">{c.fix}</span>
                      <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 md:col-span-3 md:mt-0 md:justify-end md:pt-1">
                        {p.shortName}
                        <Icon name="arrow-right" className="h-4 w-4 transition group-hover:translate-x-1 group-hover:text-electric-600" />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Ways to start ------------------------------------------------------- */}
      <section className="section bg-mist-50" aria-labelledby="start-title">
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
              Most clients begin with a short, fixed-scope engagement that produces something useful on its own, then continue with a build, programme or dedicated team.
            </p>
          </div>
          <ul className="mt-14 grid gap-5 lg:grid-cols-3">
            {startingPoints.map((sp, i) => (
              <Reveal as="li" key={sp.name} delay={i * 80} className="flex flex-col rounded-2xl bg-white p-8 ring-1 ring-navy-100">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-electric-600">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-md bg-mist-100 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-navy-600">{sp.duration}</span>
                </div>
                <h3 className="mt-8 text-2xl font-medium tracking-tight text-navy-950">{sp.name}</h3>
                <p className="mt-2 text-sm text-navy-500">{sp.for}</p>
                <p className="mt-5 leading-relaxed text-navy-700">{sp.body}</p>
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
          <p className="mt-8 text-navy-500">
            Already know what you need?{" "}
            <Link href="/how-we-work" className="font-semibold text-navy-900 underline decoration-navy-200 underline-offset-4 hover:decoration-electric-500">
              See our engagement models
            </Link>{" "}
            for projects, ongoing partnerships and dedicated teams.
          </p>
        </div>
      </section>

      {/* How we work --------------------------------------------------------- */}
      <section className="section bg-white" aria-labelledby="process-title">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              id="process-title"
              tone="light"
              index="04"
              eyebrow="How we work"
              title="A clear path from first conversation to measurable results."
            />
            <div className="lg:col-span-4 lg:text-right">
              <ButtonLink href="/how-we-work" variant="outline-dark" arrow>
                Our approach in detail
              </ButtonLink>
            </div>
          </div>
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* Why Ideasphere ------------------------------------------------------ */}
      <section className="section relative overflow-hidden bg-navy-950" aria-labelledby="why-title">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-site relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              id="why-title"
              index="05"
              eyebrow="Why Ideasphere"
              title={
                <>
                  Not a dev shop. Not a marketing agency. <span className="text-gradient">A growth partner.</span>
                </>
              }
            />
            <p className="text-lg leading-relaxed text-navy-200 lg:col-span-4">
              Most businesses hire one firm to build and another to sell, and the outcome falls between them. We bring both together.
            </p>
          </div>

          <div className="mt-14 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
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
                {comparison.map((row, i) => (
                  <tr key={row.label} className="border-b border-white/10">
                    <th scope="row" className="py-5 pr-6 align-top text-sm font-medium text-white">{row.label}</th>
                    <td className="py-5 pr-6 align-top text-[15px] text-navy-300">{row.dev}</td>
                    <td className="py-5 pr-6 align-top text-[15px] text-navy-300">{row.marketing}</td>
                    <td className={`bg-white/[0.05] px-6 py-5 align-top text-[15px] font-medium text-white ${i === comparison.length - 1 ? "rounded-b-xl" : ""}`}>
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
              index="06"
              eyebrow="Featured work"
              title="We build and run our own products, too."
            />
            <p className="text-lg leading-relaxed text-navy-200 lg:col-span-4">
              Our ventures are where we test new approaches to AI and automation before we bring what works to clients.
            </p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {featured && (
              <Reveal className="lg:col-span-2">
                <WorkCard item={featured} featured />
              </Reveal>
            )}
            <Reveal delay={100} className="flex flex-col justify-between rounded-2xl border border-dashed border-white/20 p-7">
              <div>
                <p className="inline-flex rounded-md bg-amber-400/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-amber-200">
                  Placeholder
                </p>
                <h3 className="mt-5 text-xl font-medium text-white">Client case studies</h3>
                <p className="mt-3 leading-relaxed text-navy-200">
                  Client engagements will be published here once details and results have been verified and approved by each client.
                </p>
              </div>
              <Link href="/work" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-electric-200">
                See all work
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Who we help --------------------------------------------------------- */}
      <section className="section bg-white" aria-labelledby="audiences-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="audiences-title"
              tone="light"
              index="07"
              eyebrow="Who we help"
              title="Built for businesses at every stage."
            />
          </div>
          <ul className="border-t border-navy-200 lg:col-span-8">
            {audiences.map((a) => (
              <li key={a.title} className="border-b border-navy-200">
                <Link href={a.href} className="group grid items-baseline gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                  <span className="text-xl font-medium tracking-tight text-navy-950 sm:col-span-5">{a.title}</span>
                  <span className="text-[15px] leading-relaxed text-navy-600 sm:col-span-6">{a.body}</span>
                  <Icon name="arrow-right" className="hidden h-5 w-5 justify-self-end text-navy-300 transition group-hover:translate-x-1 group-hover:text-electric-600 sm:col-span-1 sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ ----------------------------------------------------------------- */}
      <section className="section bg-mist-50" aria-labelledby="faq-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" tone="light" index="08" eyebrow="In brief" title="Common questions" />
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
