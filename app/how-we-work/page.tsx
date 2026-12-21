import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FAQ from "@/components/ui/FAQ";
import JsonLd from "@/components/ui/JsonLd";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import ProcessSteps from "@/components/sections/ProcessSteps";
import { processSteps } from "@/data/site";
import type { IconName } from "@/components/ui/Icon";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "How We Work: Discover, Strategize, Build, Launch, Grow",
  description:
    "Ideasphere's delivery approach: discover, strategize, build, launch, and optimize and grow, with flexible engagement models from focused projects to dedicated teams.",
  path: "/how-we-work",
});

const detail: Record<string, string[]> = {
  Discover: ["Stakeholder interviews and goal setting", "Process, product or funnel audit", "Success metrics agreed up front"],
  Strategize: ["Prioritised opportunities and business case", "Scope, roadmap and timeline", "Team and engagement model"],
  Build: ["Short delivery cycles with regular demos", "Design, engineering, automation or campaigns", "Quality, security and accessibility built in"],
  Launch: ["Testing and staged rollout", "Training and documentation", "Monitoring and go-to-market support"],
  "Optimize & Grow": ["Reporting against agreed outcomes", "Experiments and continuous improvement", "Roadmap for the next stage"],
};

const models: { title: string; body: string; icon: IconName }[] = [
  { title: "Focused project", body: "A defined scope and outcome, such as an MVP, an automation pilot or a campaign launch.", icon: "target" },
  { title: "Ongoing partnership", body: "A monthly retainer for continuous product development, automation or growth programmes.", icon: "refresh" },
  { title: "Dedicated team", body: "A cross-functional team working as an extension of yours, scaled up or down as needed.", icon: "users" },
];

const faqs = [
  {
    q: "How long does a typical engagement take?",
    a: "It depends on scope. Automation pilots and campaign launches are often measured in weeks, while full product builds take longer. We agree a timeline during the Strategize step, before any build begins.",
  },
  {
    q: "How do you report progress?",
    a: "You'll see working results regularly, through demos, dashboards or reports depending on the work, and we review progress against the outcomes agreed during discovery.",
  },
];

export default function HowWeWorkPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        breadcrumbs={[{ name: "How We Work", path: "/how-we-work" }]}
        eyebrow="How we work"
        title={
          <>
            A clear process, <span className="text-gradient">built around outcomes.</span>
          </>
        }
        intro="Whether we're building a product, automating operations or growing your customer base, every engagement follows the same five steps."
      >
        <ButtonLink href="/contact?type=consultation" size="lg" arrow>
          Schedule a Consultation
        </ButtonLink>
      </PageHero>

      <section className="section bg-mist-50" aria-labelledby="steps-title">
        <div className="container-site">
          <h2 id="steps-title" className="sr-only">
            Our five steps
          </h2>
          <ProcessSteps />
          <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 60} className="rounded-2xl border border-navy-100 bg-white p-6">
                <h3 className="text-base font-semibold text-navy-900">
                  {i + 1}. {s.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-[15px] text-navy-600">
                  {detail[s.title].map((d) => (
                    <li key={d} className="flex gap-2">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" />
                      {d}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-navy-950" aria-labelledby="models-title">
        <div className="container-site">
          <SectionHeading id="models-title" eyebrow="Engagement models" title="Flexible ways to work together" />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {models.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 80} className="card-dark p-8">
                <Icon name={m.icon} className="h-6 w-6 text-electric-300" />
                <h3 className="mt-5 text-xl font-medium tracking-tight text-white">{m.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-200">{m.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="faq-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="faq-title" tone="light" eyebrow="FAQ" title="Working with us" />
          </div>
          <div className="lg:col-span-8">
            <FAQ items={faqs} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
