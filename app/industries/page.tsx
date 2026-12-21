import Link from "next/link";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import { getPillar, industries } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries: SaaS, Professional Services, E-commerce & More",
  description:
    "How Ideasphere helps SaaS and technology companies, professional services firms, e-commerce and retail, education, local businesses and established enterprises with AI, software and growth.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Industries", path: "/industries" }]}
        eyebrow="Industries"
        title={
          <>
            Different industries. <span className="text-gradient">The same goal: growth.</span>
          </>
        }
        intro="We focus on the business models we understand best. Here's how our practices typically come together for each."
      >
        <ButtonLink href="/contact" size="lg" arrow>
          Discuss Your Business Challenge
        </ButtonLink>
      </PageHero>

      <nav aria-label="Industries on this page" className="sticky top-[72px] z-30 border-b border-navy-100 bg-white/95 backdrop-blur">
        <ul className="container-site flex gap-1 overflow-x-auto py-3 text-sm [mask-image:linear-gradient(to_right,black_85%,transparent)] [scrollbar-width:none] md:[mask-image:none]">
          {industries.map((ind) => (
            <li key={ind.id} className="shrink-0">
              <a href={`#${ind.id}`} className="block rounded-full px-3.5 py-1.5 font-medium text-navy-600 hover:bg-mist-100 hover:text-navy-900">
                {ind.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="bg-aurora-light py-16 sm:py-20" aria-label="Industry details">
        <div className="container-site space-y-6">
          {industries.map((ind) => (
            <Reveal
              key={ind.id}
              as="article"
              id={ind.id}
              className="card-light scroll-mt-40 grid gap-8 p-7 sm:p-10 lg:grid-cols-12"
              aria-labelledby={`${ind.id}-title`}
            >
              <div className="lg:col-span-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-electric-300">
                  <Icon name={ind.icon} className="h-6 w-6" />
                </span>
                <h2 id={`${ind.id}-title`} className="mt-5 text-2xl font-medium tracking-tight text-navy-900 sm:text-3xl">
                  {ind.name}
                </h2>
                <p className="mt-3 leading-relaxed text-navy-500">{ind.summary}</p>
              </div>
              <div className="lg:col-span-3">
                <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-navy-400">Common challenges</h3>
                <ul className="mt-4 space-y-3">
                  {ind.challenges.map((c) => (
                    <li key={c} className="flex gap-2.5 text-navy-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-4">
                <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-navy-400">How we help</h3>
                <ul className="mt-4 space-y-2">
                  {ind.pillars.map((slug) => {
                    const p = getPillar(slug)!;
                    return (
                      <li key={slug}>
                        <Link
                          href={`/solutions/${slug}`}
                          className="group flex items-center justify-between gap-3 rounded-xl border border-navy-100 px-4 py-3 transition hover:border-electric-300 hover:bg-mist-50"
                        >
                          <span className="flex items-center gap-3 font-medium text-navy-800">
                            <Icon name={p.icon} className="h-5 w-5 text-electric-600" />
                            {p.shortName}
                          </span>
                          <Icon name="arrow-right" className="h-4 w-4 text-navy-300 transition group-hover:translate-x-0.5 group-hover:text-electric-600" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        eyebrow="Don't see your industry?"
        title="If you have a business challenge, we'd like to hear it."
        body="Many of the problems we solve, such as manual processes, outdated software and unpredictable customer acquisition, look similar across industries."
      />
    </>
  );
}
