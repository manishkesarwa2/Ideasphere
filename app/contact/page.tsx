import { Suspense } from "react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { company } from "@/data/site";
import { absoluteUrl, organizationId, pageMetadata } from "@/lib/seo";
import ContactForm from "./ContactForm";

export const metadata = pageMetadata({
  title: "Contact Us: Let's Talk About Your Business",
  description:
    "Tell us about your business challenge. Ideasphere helps with AI automation, product and software development, and B2B and B2C marketing. We respond within one business day.",
  path: "/contact",
});

const nextSteps = [
  { title: "We review your challenge", body: "We read every enquiry and reply within one business day." },
  { title: "A focused conversation", body: "A short call to understand your goals, constraints and what success looks like." },
  { title: "A clear recommendation", body: "We suggest an approach, scope and next steps, with no obligation." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: absoluteUrl("/contact"),
          name: "Contact Ideasphere",
          about: { "@id": organizationId },
        }}
      />
      <section className="bg-hero relative overflow-hidden">
        <div className="bg-grid absolute inset-0" aria-hidden="true" />
        <div className="container-site relative grid gap-12 pb-20 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-16 lg:pb-28">
          <div className="lg:col-span-5">
            <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
            <p className="eyebrow text-electric-300">
              <span className="h-px w-6 bg-electric-400" aria-hidden="true" />
              Let&apos;s talk
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] text-white sm:text-5xl">
              Have a business challenge? <span className="text-gradient">Let&apos;s solve it together.</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-navy-200">
              Whether you want to build a product, automate your operations or grow your customer base, tell us where you are and where you want to be.
            </p>

            <ol className="mt-10 space-y-6">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 font-display text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="font-sans text-base font-semibold text-white">{s.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-navy-200">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 space-y-3 border-t border-white/10 pt-8 text-navy-100">
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-white">
                <Icon name="mail" className="h-5 w-5 text-electric-300" />
                {company.email}
              </a>
              <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-3 hover:text-white">
                <Icon name="phone" className="h-5 w-5 text-electric-300" />
                {company.phone}
              </a>
              <p className="flex items-center gap-3">
                <Icon name="pin" className="h-5 w-5 text-electric-300" />
                {company.city}, {company.country}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-white p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-10">
              <Suspense fallback={<div className="h-[560px] animate-pulse rounded-xl bg-mist-100" />}>
                <ContactHeading />
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactHeading() {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold text-navy-900">Tell us about your business</h2>
      <p className="mt-1.5 text-navy-500">It takes about two minutes. Prefer a call? Mention it in your message and we&apos;ll schedule a consultation.</p>
    </div>
  );
}
