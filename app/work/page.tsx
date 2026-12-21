import ButtonLink from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import WorkCard from "@/components/sections/WorkCard";
import { pillars, useCases, work } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work: Products, Ventures & What We Build",
  description:
    "Products and ventures built by Ideasphere, including TalentMeta.ai, and the AI automation, software and growth work we deliver for clients.",
  path: "/work",
});

export default function WorkPage() {
  const ventures = work.filter((w) => w.type === "internal-venture");
  const clients = work.filter((w) => w.type === "client" && !w.placeholder);

  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "Our Work", path: "/work" }]}
        eyebrow="Our work"
        title={
          <>
            Products we&apos;ve built and <span className="text-gradient">problems we&apos;ve solved.</span>
          </>
        }
        intro="Our own ventures, and the kind of products, automations and growth programmes we build for clients."
      >
        <ButtonLink href="/contact?service=product-development" size="lg" arrow>
          Build Your Product
        </ButtonLink>
      </PageHero>

      <section className="section bg-aurora" aria-labelledby="ventures-title">
        <div className="container-site">
          <SectionHeading
            id="ventures-title"
            eyebrow="Internal ventures"
            title="Built and operated by Ideasphere"
            intro="Our own products are where we develop and prove new approaches in AI and automation before applying them for clients."
          />
          <div className="mt-12 grid gap-6">
            {ventures.map((w) => (
              <Reveal key={w.slug}>
                <WorkCard item={w} featured />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {clients.length > 0 && (
        <section className="section bg-navy-950 pt-0" aria-labelledby="clients-title">
          <div className="container-site border-t border-white/10 pt-20">
            <SectionHeading
              id="clients-title"
              eyebrow="Client work"
              title="Built for our clients"
              intro="Live products we designed and built for client businesses."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {clients.map((w) => (
                <Reveal key={w.slug}>
                  <WorkCard item={w} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section bg-aurora-light" aria-labelledby="capabilities-title">
        <div className="container-site">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              id="capabilities-title"
              tone="light"
              eyebrow="What we build"
              title={
                <>
                  The kind of work <span className="text-gradient-dark">we take on.</span>
                </>
              }
            />
            <p className="text-navy-500 lg:col-span-4">Typical builds and programmes across our three practices.</p>
          </div>
          <div className="mt-12 space-y-12">
            {pillars.map((p) => (
              <div key={p.slug} className="grid gap-6 border-t border-navy-200 pt-8 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <h3 className="text-xl font-medium tracking-tight text-navy-950">{p.shortName}</h3>
                  <a href={`/solutions/${p.slug}`} className="mt-2 inline-block text-sm font-semibold text-electric-700 hover:text-electric-900">
                    Explore {p.shortName} →
                  </a>
                </div>
                <ul className="grid gap-5 md:grid-cols-3 lg:col-span-9">
                  {useCases[p.slug].map((ex, i) => (
                    <Reveal as="li" key={ex.title} delay={i * 60} className="glass-light rounded-2xl p-6">
                      <p className="font-medium text-navy-950">{ex.title}</p>
                      <p className="mt-2 text-[15px] leading-relaxed text-navy-600">{ex.body}</p>
                      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-navy-400">{ex.stack}</p>
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Your project could be next"
        title="Let's build something worth showcasing."
        primary={{ href: "/contact", label: "Discuss Your Business Challenge" }}
      />
    </>
  );
}
