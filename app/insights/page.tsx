import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import NewsletterForm from "@/components/layout/NewsletterForm";
import { insightTopics } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights on AI Automation, Product Development & Growth",
  description:
    "Practical insights from Ideasphere on AI automation, AI agents, SaaS and MVP development, B2B demand generation, Generative Engine Optimization and consumer growth.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Insights", path: "/insights" }]}
        eyebrow="Insights"
        title={
          <>
            Practical thinking on <span className="text-gradient">AI, product and growth.</span>
          </>
        }
        intro="Clear, experience-led guidance for founders and business leaders. Our first articles are being written now. Subscribe to get them when they're published."
      />

      <section className="section bg-white" aria-labelledby="upcoming-title">
        <div className="container-site">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="upcoming-title" className="text-3xl font-medium tracking-tight text-navy-900">
              Coming soon
            </h2>
            <p className="text-sm text-navy-400">Upcoming articles. Topics may change before publication.</p>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {insightTopics.map((t, i) => (
              <Reveal as="li" key={t.title} delay={(i % 3) * 70}>
                <article className="flex h-full flex-col rounded-2xl border border-navy-100 p-7">
                  <div className="flex items-center justify-between gap-3">
                    <Link href={`/solutions/${t.pillar}`} className="text-xs font-semibold uppercase tracking-[0.14em] text-electric-600 hover:text-electric-800">
                      {t.category}
                    </Link>
                    <span className="rounded-md bg-mist-100 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-navy-500">Coming soon</span>
                  </div>
                  <h3 className="mt-5 text-xl font-medium tracking-tight leading-snug text-navy-900">{t.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-navy-500">{t.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm text-navy-400">
                    <Icon name="clock" className="h-4 w-4" />
                    In progress
                  </span>
                </article>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 grid gap-8 rounded-2xl bg-mist-50 p-8 sm:p-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-2xl font-medium tracking-tight text-navy-900">Get new insights by email</h2>
              <p className="mt-2 text-navy-500">Occasional, practical notes on AI, product and growth. No spam.</p>
            </div>
            <NewsletterForm tone="light" id="insights-newsletter" />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
