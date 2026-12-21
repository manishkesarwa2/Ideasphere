import ButtonLink from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import PageHero from "@/components/sections/PageHero";
import CTASection from "@/components/sections/CTASection";
import HeroVisual from "@/components/visuals/HeroVisual";
import { company, differentiators, pillars } from "@/data/site";
import type { IconName } from "@/components/ui/Icon";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us: AI-Powered Business Transformation & Growth Studio",
  description:
    "Ideasphere is an AI-powered business transformation and growth studio based in Delhi, India, helping startups, SMBs and established organisations use AI, software, automation and marketing to build better businesses.",
  path: "/about",
});

const values: { title: string; body: string; icon: IconName }[] = [
  { title: "Intelligent", body: "We think before we build, and use AI where it genuinely makes a business better.", icon: "spark" },
  { title: "Trustworthy", body: "We are honest about what will work, transparent about progress and careful with your data.", icon: "shield" },
  { title: "Results-oriented", body: "Success is measured in business outcomes, not hours logged or features shipped.", icon: "target" },
  { title: "Forward-looking", body: "We help clients prepare for where technology and customers are heading next.", icon: "compass" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ name: "About Us", path: "/about" }]}
        eyebrow="About Ideasphere"
        title={
          <>
            Your strategic technology and <span className="text-gradient">growth partner.</span>
          </>
        }
        intro="We help startups, small and medium businesses and established organisations use AI, software engineering, automation and digital marketing to build better businesses."
        aside={
          <div className="mx-auto max-w-[420px]">
            <HeroVisual />
          </div>
        }
      >
        <ButtonLink href="/contact?type=consultation" size="lg" arrow>
          Schedule a Consultation
        </ButtonLink>
      </PageHero>

      <section className="section bg-white" aria-labelledby="story-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="story-title" tone="light" eyebrow="Our story" title="From product studio to transformation and growth partner." />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-navy-600 lg:col-span-7">
            <p>
              Ideasphere began as a digital product studio, designing and building software products for startups and businesses, and launching our own ventures such as TalentMeta.ai.
            </p>
            <p>
              Building products taught us that great software is only half of the story. Businesses also need to operate efficiently and reach the right customers. So we&apos;ve brought AI automation and B2B and B2C marketing together with product development under one roof.
            </p>
            <p>
              Today, Ideasphere is an AI-powered business transformation and growth studio. We work with clients to understand their business challenges, build the right solutions, automate operations and help them acquire customers.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-navy-950" aria-labelledby="mission-title">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal className="card-dark p-8 sm:p-10">
              <p className="eyebrow text-electric-300">Mission</p>
              <h2 id="mission-title" className="mt-4 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                To help startups, small and medium businesses and established organisations use AI, software engineering, automation and digital marketing to build better businesses.
              </h2>
            </Reveal>
            <Reveal delay={100} className="card-dark p-8 sm:p-10">
              <p className="eyebrow text-violet-300">What we stand for</p>
              <p className="mt-4 font-display text-4xl font-semibold text-white sm:text-5xl">{company.tagline}</p>
              <ul className="mt-8 grid grid-cols-2 gap-3 text-sm text-navy-200">
                {pillars.map((p) => (
                  <li key={p.slug} className="flex items-center gap-2">
                    <Icon name={p.icon} className="h-4 w-4 text-electric-300" />
                    {p.shortName}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-mist-50" aria-labelledby="values-title">
        <div className="container-site">
          <SectionHeading id="values-title" tone="light" eyebrow="How we work with clients" title="The principles behind every engagement" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 60} className="rounded-2xl bg-white p-7 shadow-sm">
                <Icon name={v.icon} className="h-6 w-6 text-electric-600" />
                <h3 className="mt-5 text-lg font-semibold text-navy-900">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-navy-500">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="why-title">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading id="why-title" tone="light" eyebrow="Why Ideasphere" title="What makes us different" />
            <ButtonLink href="/how-we-work" variant="outline-dark" arrow className="mt-8">
              How we work
            </ButtonLink>
          </div>
          <ul className="divide-y divide-navy-100 border-y border-navy-100 lg:col-span-8">
            {differentiators.map((d) => (
              <li key={d.title} className="flex gap-5 py-6">
                <Icon name={d.icon} className="mt-1 h-6 w-6 shrink-0 text-electric-600" />
                <div>
                  <h3 className="text-lg font-semibold text-navy-900">{d.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-navy-500">{d.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TODO(content): replace with verified leadership profiles and photos. */}
      <section className="bg-mist-50 py-16" aria-labelledby="team-title">
        <div className="container-site">
          <div className="rounded-2xl border border-dashed border-navy-200 bg-white p-8 sm:p-10">
            <p className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Placeholder · leadership profiles</p>
            <h2 id="team-title" className="mt-4 text-2xl font-semibold text-navy-900">
              The people behind Ideasphere
            </h2>
            <p className="mt-2 max-w-2xl text-navy-500">
              Leadership names, roles, short bios and professional photos will be added here once confirmed. {company.legalName} is based in {company.city}, {company.country}.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
