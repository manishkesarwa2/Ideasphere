import Link from "next/link";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import PillarVisual from "@/components/visuals/PillarVisual";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import { pillars } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Solutions: AI Automation, Product Development & Marketing",
  description:
    "Explore Ideasphere's four solution areas: AI automation and intelligent agents, digital product and software development, B2B marketing and growth, and B2C marketing and growth.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Solutions", path: "/solutions" }]}
        eyebrow="Solutions"
        title={
          <>
            Build, automate and grow with <span className="text-gradient">one partner.</span>
          </>
        }
        intro="Four connected practices cover the full journey from idea to revenue. Start with the one that fits your challenge today and add others as you grow."
      >
        <ButtonLink href="/contact" size="lg" arrow>
          Discuss Your Business Challenge
        </ButtonLink>
      </PageHero>

      <section className="section bg-mist-50" aria-labelledby="pillars-title">
        <div className="container-site">
          <h2 id="pillars-title" className="sr-only">
            Our four solution areas
          </h2>
          <div className="space-y-8">
            {pillars.map((p, i) => (
              <Reveal
                key={p.slug}
                as="article"
                className="card-light grid overflow-hidden lg:grid-cols-12"
                aria-labelledby={`pillar-${p.slug}`}
              >
                <div className={`p-3 lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                  <PillarVisual slug={p.slug} className="h-full min-h-[220px]" />
                </div>
                <div className="flex flex-col p-7 sm:p-10 lg:col-span-7">
                  <p className="eyebrow text-electric-600">
                    {String(i + 1).padStart(2, "0")} · {p.verb}
                  </p>
                  <h3 id={`pillar-${p.slug}`} className="mt-3 text-2xl font-medium tracking-tight text-navy-900 sm:text-3xl">
                    {p.name}
                  </h3>
                  <p className="mt-3 text-lg font-medium text-navy-700">{p.keyMessage}</p>
                  <p className="mt-3 leading-relaxed text-navy-500">{p.summary}</p>
                  <ul className="mt-6 grid gap-x-6 gap-y-2 text-[15px] text-navy-700 sm:grid-cols-2">
                    {p.services.map((s) => (
                      <li key={s.title} className="flex gap-2">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />
                        {s.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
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

      <section className="section bg-white" aria-labelledby="combined-title">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            id="combined-title"
            tone="light"
            eyebrow="Better together"
            title="Most growth challenges cross more than one discipline."
            intro="A new product needs customers. An automated sales process needs leads to work with. Because our product, automation and marketing teams plan together, nothing gets lost between agencies."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              { t: "Launch a new product", d: "Product Development + B2B or B2C Marketing" },
              { t: "Scale a B2B pipeline", d: "B2B Marketing + AI Automation for CRM and follow-up" },
              { t: "Modernise operations", d: "AI Automation + Product Development for legacy systems" },
              { t: "Grow a consumer brand", d: "B2C Marketing + automation for retention journeys" },
            ].map((x) => (
              <li key={x.t} className="rounded-2xl border border-navy-100 p-6">
                <h3 className="text-lg font-medium tracking-tight text-navy-900">{x.t}</h3>
                <p className="mt-2 text-[15px] text-navy-500">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </>
  );
}
