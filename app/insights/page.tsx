import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import NewsletterForm from "@/components/layout/NewsletterForm";
import { pillars } from "@/data/site";

const topics: Record<string, string[]> = {
  "ai-automation": ["Where automation pays off first", "AI agents in real operations", "Keeping AI workflows reliable"],
  "product-development": ["Scoping an MVP that can grow", "Adding AI to existing products", "Modernising legacy software"],
  "growth-marketing": ["Generative Engine Optimization (GEO)", "Building predictable B2B pipeline", "Profitable consumer acquisition"],
};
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
        intro="Practical guidance on AI, product and growth for founders and business leaders, delivered by email."
      />

      <section className="section bg-white" aria-labelledby="upcoming-title">
        <div className="container-site">
          <h2 id="upcoming-title" className="text-3xl font-medium tracking-tight text-navy-950">
            What we write about
          </h2>
          <ul className="mt-10 grid border-t border-navy-200 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 70} className={`border-b border-navy-200 py-8 md:pr-8 ${i > 0 ? "md:border-l md:pl-8" : ""}`}>
                <span className="font-mono text-xs text-electric-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-2xl font-medium tracking-tight text-navy-950">{p.shortName}</h3>
                <ul className="mt-4 space-y-2 text-[15px] text-navy-600">
                  {topics[p.slug].map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Link href={`/solutions/${p.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-electric-700">
                  Explore {p.shortName}
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 grid gap-8 glass-light rounded-2xl bg-aurora-light p-8 sm:p-10 lg:grid-cols-2 lg:items-center">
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
