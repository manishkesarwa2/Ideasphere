import ButtonLink from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import type { ReactNode } from "react";

export default function CTASection({
  eyebrow = "Have a business challenge?",
  title = "Let's build the solution together.",
  body = "Tell us what you're trying to achieve. We'll come back within one business day with initial thoughts and suggested next steps, with no obligation.",
  primary = { href: "/contact", label: "Discuss Your Business Challenge" },
  secondary = { href: "/contact?type=consultation", label: "Schedule a Consultation" },
}: {
  eyebrow?: string;
  title?: ReactNode;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string } | null;
}) {
  return (
    <section className="bg-navy-950 py-20 sm:py-24" aria-labelledby="cta-title">
      <div className="container-site">
        <Reveal className="relative overflow-hidden rounded-[28px] border border-white/10 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 80% at 15% 0%, rgba(59,100,255,0.35) 0%, transparent 60%), radial-gradient(60% 80% at 90% 100%, rgba(124,77,255,0.3) 0%, transparent 60%), #0a1028",
            }}
          />
          <div className="bg-grid absolute inset-0 opacity-70" aria-hidden="true" />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow justify-center text-electric-200">{eyebrow}</p>
            <h2 id="cta-title" className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-navy-200">{body}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={primary.href} size="lg" arrow>
                {primary.label}
              </ButtonLink>
              {secondary && (
                <ButtonLink href={secondary.href} size="lg" variant="secondary">
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
