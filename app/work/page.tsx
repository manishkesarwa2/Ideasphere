import ButtonLink from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import WorkCard from "@/components/sections/WorkCard";
import { work } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work: Products, Ventures & Case Studies",
  description:
    "Products and ventures built by Ideasphere, including TalentMeta.ai, our AI-powered recruitment platform, and client case studies in AI automation, software and growth.",
  path: "/work",
});

export default function WorkPage() {
  const ventures = work.filter((w) => w.type === "internal-venture");
  const clients = work.filter((w) => w.type === "client");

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
        intro="We clearly separate our own ventures from client engagements, and we only publish results that have been verified."
      >
        <ButtonLink href="/contact?service=product-development" size="lg" arrow>
          Build Your Product
        </ButtonLink>
      </PageHero>

      <section className="section bg-navy-950" aria-labelledby="ventures-title">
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

      <section className="section bg-white" aria-labelledby="clients-title">
        <div className="container-site">
          <SectionHeading
            id="clients-title"
            tone="light"
            eyebrow="Client engagements"
            title="Client case studies"
            intro="We are preparing detailed case studies with our clients' approval. Each will cover the challenge, our approach and verified results."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {clients.map((w, i) => (
              <Reveal key={w.slug} delay={i * 80}>
                <WorkCard item={w} />
              </Reveal>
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
