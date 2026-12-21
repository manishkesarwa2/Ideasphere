import Link from "next/link";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQ from "@/components/ui/FAQ";
import JsonLd from "@/components/ui/JsonLd";
import HeroVisual from "@/components/visuals/HeroVisual";
import PillarVisual from "@/components/visuals/PillarVisual";
import ProcessSteps from "@/components/sections/ProcessSteps";
import CTASection from "@/components/sections/CTASection";
import WorkCard from "@/components/sections/WorkCard";
import {
  audiences,
  capabilities,
  challenges,
  company,
  differentiators,
  pillars,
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

      {/* 1. Hero ------------------------------------------------------------ */}
      <section className="bg-hero relative overflow-hidden" aria-labelledby="hero-title">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="container-site relative grid items-center gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="eyebrow text-electric-200">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-electric-400" />
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              </span>
              {company.tagline}
            </p>
            <h1
              id="hero-title"
              className="mt-6 text-[2.5rem] font-semibold leading-[1.06] text-white sm:text-6xl lg:text-[4rem]"
            >
              We help businesses transform ideas into <span className="text-gradient">intelligent products</span> and
              turn technology into <span className="text-gradient">measurable growth.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-200 sm:text-xl">{company.supporting}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg" arrow>
                Let&apos;s Talk About Your Business
              </ButtonLink>
              <ButtonLink href="#solutions" size="lg" variant="secondary">
                Explore Our Solutions
              </ButtonLink>
            </div>
            <p className="mt-10 text-sm text-navy-300">
              For founders, SaaS companies, SMBs, established businesses and consumer brands.
            </p>
          </div>
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* 2. Trust & capabilities ---------------------------------------------- */}
      <section className="border-y border-white/10 bg-navy-950" aria-labelledby="capabilities-title">
        <div className="container-site py-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-3">
              <h2 id="capabilities-title" className="font-sans text-sm font-semibold uppercase tracking-[0.16em] text-navy-200">
                Technology and growth capabilities under one roof
              </h2>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
              {capabilities.map((c) => (
                <li key={c.label} className="bg-navy-950 p-5">
                  <div className="flex items-center gap-2.5 text-white">
                    <Icon name={c.icon} className="h-5 w-5 text-electric-300" />
                    <span className="font-display font-semibold">{c.label}</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm text-navy-200">
                    {c.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
          {verifiedStats.length > 0 && (
            <dl className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {verifiedStats.map((s) => (
                <div key={s.label}>
                  <dt className="text-sm text-navy-200">{s.label}</dt>
                  <dd className="font-display text-3xl font-semibold text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {/* 3. What we do ------------------------------------------------------- */}
      <section id="solutions" className="section scroll-mt-20 bg-mist-50" aria-labelledby="what-we-do-title">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              id="what-we-do-title"
              tone="light"
              eyebrow="What we do"
              title="Four connected practices. One partner for building, automating and growing."
              intro="Each practice stands on its own. Together, they let us take a business challenge from strategy to software to customers."
            />
            <ButtonLink href="/solutions" variant="outline-dark" arrow className="shrink-0 self-start lg:self-auto">
              All solutions
            </ButtonLink>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 80} as="article" className="card-light lift flex flex-col overflow-hidden">
                <PillarVisual slug={p.slug} className="m-3 mb-0 aspect-[16/8]" />
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <p className="eyebrow text-electric-600">
                    {String(i + 1).padStart(2, "0")} · {p.verb}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-navy-900">{p.name}</h3>
                  <p className="mt-2 font-medium text-navy-700">{p.keyMessage}</p>
                  <p className="mt-3 leading-relaxed text-navy-500">{p.summary}</p>
                  <ul className="mt-5 grid gap-2 text-[15px] text-navy-700 sm:grid-cols-2">
                    {p.services.slice(0, 4).map((s) => (
                      <li key={s.title} className="flex gap-2">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />
                        {s.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
                    <ButtonLink href={`/solutions/${p.slug}`} arrow>
                      Explore {p.shortName}
                    </ButtonLink>
                    <Link
                      href={`/contact?service=${p.serviceValue}`}
                      className="text-sm font-semibold text-navy-700 underline-offset-4 hover:text-electric-600 hover:underline"
                    >
                      {p.cta}
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Business challenges ---------------------------------------------- */}
      <section className="section bg-white" aria-labelledby="challenges-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="challenges-title"
                tone="light"
                eyebrow="Business challenges we solve"
                title="We start with the problem, not the technology."
                intro="Most of the businesses we speak to are dealing with one or more of these. Each maps to a practice that can help."
              />
              <ButtonLink href="/contact" arrow className="mt-8">
                Discuss Your Business Challenge
              </ButtonLink>
            </div>
          </div>
          <ul className="divide-y divide-navy-100 border-y border-navy-100 lg:col-span-7">
            {challenges.map((c, i) => {
              const p = pillars.find((x) => x.slug === c.pillar)!;
              return (
                <Reveal as="li" key={c.title} delay={i * 50}>
                  <Link
                    href={`/solutions/${p.slug}`}
                    className="group flex items-start gap-5 py-7 transition"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mist-100 text-navy-700 transition group-hover:bg-electric-500 group-hover:text-white">
                      <Icon name={c.icon} className="h-6 w-6" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-xl font-semibold text-navy-900">{c.title}</span>
                      <span className="mt-1.5 block leading-relaxed text-navy-500">{c.body}</span>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600">
                        How {p.shortName} helps
                        <Icon name="arrow-right" className="h-4 w-4 transition group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 5. How we work ------------------------------------------------------ */}
      <section className="section bg-mist-50" aria-labelledby="process-title">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              id="process-title"
              tone="light"
              eyebrow="How we work"
              title="A clear path from first conversation to measurable results."
            />
            <ButtonLink href="/how-we-work" variant="outline-dark" arrow className="shrink-0 self-start lg:self-auto">
              Our approach in detail
            </ButtonLink>
          </div>
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* 6. Featured work ---------------------------------------------------- */}
      <section className="section bg-navy-950" aria-labelledby="work-title">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              id="work-title"
              eyebrow="Featured work"
              title="We build our own products, too."
              intro="Our internal ventures are where we test new ideas in AI and automation before bringing what works to clients."
            />
            <ButtonLink href="/work" variant="secondary" arrow className="shrink-0 self-start lg:self-auto">
              View our work
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {featured && (
              <Reveal className="lg:col-span-2">
                <WorkCard item={featured} featured />
              </Reveal>
            )}
            <Reveal delay={100} className="flex flex-col justify-between rounded-2xl border border-dashed border-white/20 p-7">
              <div>
                <p className="inline-flex rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-200">
                  Placeholder
                </p>
                <h3 className="mt-5 text-xl font-semibold text-white">Client case studies</h3>
                <p className="mt-3 leading-relaxed text-navy-200">
                  Client engagements will be published here once details and results have been verified and approved by each client.
                </p>
              </div>
              <Link href="/work" className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 hover:text-white">
                See all work
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Who we help ------------------------------------------------------ */}
      <section className="section bg-white" aria-labelledby="audiences-title">
        <div className="container-site">
          <SectionHeading
            id="audiences-title"
            tone="light"
            eyebrow="Who we help"
            title="Built for businesses at every stage of growth."
            intro="Whether you're validating a first product or transforming an established organisation, we shape the team and approach around where you are."
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {audiences.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 60}>
                <Link
                  href={a.href}
                  className="group flex h-full flex-col rounded-2xl border border-navy-100 p-6 transition hover:border-electric-300 hover:bg-mist-50"
                >
                  <Icon name={a.icon} className="h-7 w-7 text-electric-600" />
                  <h3 className="mt-6 text-lg font-semibold text-navy-900">{a.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-navy-500">{a.body}</p>
                  <Icon name="arrow-right" className="mt-5 h-5 w-5 text-navy-300 transition group-hover:translate-x-1 group-hover:text-electric-600" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Why Ideasphere --------------------------------------------------- */}
      <section className="section relative overflow-hidden bg-navy-900" aria-labelledby="why-title">
        <div
          aria-hidden="true"
          className="absolute -right-40 top-0 h-[520px] w-[520px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(124,77,255,0.18) 0%, transparent 65%)" }}
        />
        <div className="container-site relative grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="why-title"
              eyebrow="Why Ideasphere"
              title="Not just a development agency. Not just a marketing agency."
              intro="We are an AI-powered business transformation and growth partner, accountable for outcomes rather than outputs."
            />
            <ButtonLink href="/about" variant="secondary" arrow className="mt-8">
              About Ideasphere
            </ButtonLink>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:col-span-7">
            {differentiators.map((d, i) => (
              <Reveal
                as="li"
                key={d.title}
                delay={i * 60}
                className={`bg-navy-900 p-7 ${i === differentiators.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <Icon name={d.icon} className="h-6 w-6 text-electric-300" />
                <h3 className="mt-5 text-lg font-semibold text-white">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-200">{d.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ: written for people and answer engines ------------------------- */}
      <section className="section bg-white" aria-labelledby="faq-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" tone="light" eyebrow="Ideasphere in brief" title="Common questions" />
          </div>
          <div className="lg:col-span-8">
            <FAQ items={homeFaqs} />
          </div>
        </div>
      </section>

      {/* 9. Final CTA -------------------------------------------------------- */}
      <CTASection />
    </>
  );
}
