import ButtonLink from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import type { ReactNode } from "react";

export default function CTASection({
  eyebrow = "Have a business challenge?",
  title = (
    <>
      Let&apos;s build the solution <span className="text-gradient">together.</span>
    </>
  ),
  body = "Tell us what you're trying to achieve. You'll hear back within one business day with initial thoughts and a suggested next step, with no obligation.",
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
    <section className="relative overflow-hidden bg-navy-950" aria-labelledby="cta-title">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
        style={{ background: "radial-gradient(45% 80% at 30% 100%, rgba(59,100,255,0.30) 0%, transparent 70%), radial-gradient(40% 70% at 75% 100%, rgba(124,77,255,0.28) 0%, transparent 70%), radial-gradient(30% 50% at 95% 0%, rgba(34,211,238,0.12) 0%, transparent 70%)" }}
      />
      <div className="container-site relative py-24 sm:py-32">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-navy-300">{eyebrow}</p>
            <h2 id="cta-title" className="mt-5 text-[2.4rem] font-medium leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
              {title}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg leading-relaxed text-navy-200">{body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">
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
