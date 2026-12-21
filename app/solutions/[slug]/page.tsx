import { notFound } from "next/navigation";
import Link from "next/link";
import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQ from "@/components/ui/FAQ";
import JsonLd from "@/components/ui/JsonLd";
import PillarVisual from "@/components/visuals/PillarVisual";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import { getPillar, pillars, useCases, work } from "@/data/site";
import { absoluteUrl, faqJsonLd, organizationId, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return pillars.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPillar(slug);
  if (!p) return {};
  return pageMetadata({ title: p.seo.title, description: p.seo.description, path: `/solutions/${p.slug}` });
}

export default async function PillarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPillar(slug);
  if (!p) notFound();

  const relatedWork = work.filter((w) => !w.placeholder && w.pillars.includes(p.slug));
  const related = p.related.map((s) => getPillar(s)!);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.name,
    serviceType: p.shortName,
    description: p.summary,
    url: absoluteUrl(`/solutions/${p.slug}`),
    provider: { "@id": organizationId },
    audience: { "@type": "BusinessAudience", audienceType: p.audience.join(", ") },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${p.shortName} services`,
      itemListElement: p.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.body },
      })),
    },
  };

  return (
    <>
      <JsonLd data={[serviceJsonLd, faqJsonLd(p.faqs)]} />

      <PageHero
        breadcrumbs={[
          { name: "Solutions", path: "/solutions" },
          { name: p.shortName, path: `/solutions/${p.slug}` },
        ]}
        eyebrow={p.name}
        title={p.keyMessage}
        intro={p.summary}
        aside={<PillarVisual slug={p.slug} className="aspect-[16/10] border border-white/10" />}
      >
        <ButtonLink href={`/contact?service=${p.serviceValue}`} size="lg" arrow>
          {p.cta}
        </ButtonLink>
        <ButtonLink href="#services" size="lg" variant="secondary">
          See what&apos;s included
        </ButtonLink>
      </PageHero>

      {/* Intro + who it's for */}
      <section className="section bg-mist-50" aria-labelledby="overview-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="overview-title" tone="light" eyebrow="Overview" title={`Why ${p.shortName} with Ideasphere`} />
            <p className="mt-6 text-lg leading-relaxed text-navy-600">{p.intro}</p>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-2xl bg-white p-7 ring-1 ring-navy-100">
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-navy-500">Who it&apos;s for</h3>
              <ul className="mt-5 space-y-3">
                {p.audience.map((a) => (
                  <li key={a} className="flex gap-3 text-navy-800">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-electric-500" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {p.tracks && (
        <section className="section bg-white" aria-labelledby="tracks-title">
          <div className="container-site">
            <SectionHeading
              id="tracks-title"
              tone="light"
              eyebrow="Two tracks"
              title={
                <>
                  B2B or consumer. <span className="text-gradient-dark">Same discipline.</span>
                </>
              }
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              {p.tracks.map((t, i) => (
                <Reveal key={t.name} delay={i * 80} className="flex flex-col rounded-2xl bg-navy-950 p-8 text-white sm:p-10">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-electric-300">{t.name}</p>
                  <h3 className="mt-6 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{t.promise}</h3>
                  <p className="mt-3 text-navy-200">For {t.for}.</p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {t.focus.map((f) => (
                      <li key={f} className="rounded-md bg-white/[0.07] px-3 py-1.5 text-sm text-navy-100">
                        {f}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Problems */}
      <section className="section bg-white" aria-labelledby="problems-title">
        <div className="container-site">
          <SectionHeading id="problems-title" tone="light" eyebrow="Challenges we solve" title="Sound familiar?" />
          <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-navy-100 bg-navy-100 md:grid-cols-2">
            {p.problems.map((x, i) => (
              <Reveal as="li" key={x.title} delay={i * 60} className="bg-white p-7 sm:p-8">
                <span className="font-mono text-xs text-electric-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-medium tracking-tight text-navy-900">{x.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-500">{x.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section scroll-mt-20 bg-navy-950" aria-labelledby="services-title">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              id="services-title"
              eyebrow="What's included"
              title={`${p.shortName} services`}
            />
            <p className="text-lg leading-relaxed text-navy-200 lg:col-span-4">
              Engage us for a single service or a combined programme. Every engagement is scoped around the outcome you need.
            </p>
          </div>
          <ul className="mt-14 grid border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">
            {p.services.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 3) * 50} className="border-b border-white/10 py-8 md:pr-8">
                <span className="font-mono text-xs text-electric-300">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-medium tracking-tight text-white">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-200">{s.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Example work */}
      <section className="section bg-mist-50" aria-labelledby="examples-title">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              id="examples-title"
              tone="light"
              eyebrow="In practice"
              title={
                <>
                  What this <span className="text-gradient-dark">can look like</span>
                </>
              }
            />
            <p className="text-navy-500 lg:col-span-4">
              Typical examples of the work in this practice, to make the services concrete. They are illustrative, not client case studies.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 lg:grid-cols-3">
            {useCases[p.slug].map((ex, i) => (
              <Reveal as="li" key={ex.title} delay={i * 70} className="flex flex-col rounded-2xl bg-white p-8 ring-1 ring-navy-100">
                <span className="font-mono text-xs text-electric-600">Example {String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-2xl font-medium tracking-tight text-navy-950">{ex.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-navy-600">{ex.body}</p>
                <p className="mt-6 border-t border-navy-100 pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-navy-400">{ex.stack}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach + outcomes */}
      <section className="section bg-white" aria-labelledby="approach-title">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="approach-title" tone="light" eyebrow="Our approach" title="How we deliver" />
            <ol className="mt-10 space-y-0">
              {p.approach.map((a, i) => (
                <li key={a.title} className="relative flex gap-6 pb-10 last:pb-0">
                  {i < p.approach.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[19px] top-11 h-[calc(100%-2.75rem)] w-px bg-navy-100" />
                  )}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy-200 bg-white font-mono text-xs text-navy-900">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-medium tracking-tight text-navy-900">{a.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-navy-500">{a.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-2xl bg-navy-900 p-8 text-white">
              <h3 className="text-xl font-medium tracking-tight">Outcomes we work towards</h3>
              <ul className="mt-6 space-y-4">
                {p.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 text-navy-100">
                    <Icon name="target" className="mt-0.5 h-5 w-5 shrink-0 text-electric-300" />
                    {o}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-sm text-navy-300">
                Specific targets are agreed with you during discovery and reported against throughout the engagement.
              </p>
              <ButtonLink href={`/contact?service=${p.serviceValue}`} variant="light" arrow className="mt-6 w-full">
                {p.cta}
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      {relatedWork.length > 0 && (
        <section className="bg-white pb-4 pt-0" aria-labelledby="related-work-title">
          <div className="container-site flex flex-col gap-6 rounded-2xl border border-navy-100 bg-white p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow text-electric-600">Related work</p>
              <h2 id="related-work-title" className="mt-2 text-2xl font-medium tracking-tight text-navy-900">
                {relatedWork.map((w) => w.name).join(", ")}
              </h2>
              <p className="mt-1 text-navy-500">{relatedWork[0].summary}</p>
            </div>
            <ButtonLink href="/work" variant="outline-dark" arrow className="shrink-0">
              View our work
            </ButtonLink>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section bg-white" aria-labelledby="faq-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" tone="light" eyebrow="FAQ" title={`${p.shortName} questions`} />
          </div>
          <div className="lg:col-span-8">
            <FAQ items={p.faqs} />
          </div>
        </div>
      </section>

      {/* Related pillars */}
      <section className="bg-mist-50 py-16" aria-labelledby="related-title">
        <div className="container-site">
          <h2 id="related-title" className="text-2xl font-medium tracking-tight text-navy-900">
            Often combined with
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/solutions/${r.slug}`}
                  className="group flex h-full items-start gap-5 rounded-2xl border border-navy-100 bg-white p-6 transition hover:border-electric-300"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist-100 text-navy-700">
                    <Icon name={r.icon} className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-lg font-medium tracking-tight text-navy-900">{r.name}</span>
                    <span className="mt-1 block text-navy-500">{r.keyMessage}</span>
                  </span>
                  <Icon name="arrow-right" className="mt-1 h-5 w-5 text-navy-300 transition group-hover:translate-x-1 group-hover:text-electric-600" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        primary={{ href: `/contact?service=${p.serviceValue}`, label: p.cta }}
      />
    </>
  );
}
