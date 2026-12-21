import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { processSteps } from "@/data/site";

/** Five-step delivery model, shown on light backgrounds. */
export default function ProcessSteps() {
  return (
    <ol className="relative grid gap-4 md:grid-cols-5 md:gap-0">
      <div aria-hidden="true" className="absolute left-0 right-0 top-[27px] hidden h-px bg-gradient-to-r from-electric-200 via-violet-200 to-electric-200 md:block" />
      {processSteps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 80} className="relative md:px-4 md:text-left">
          <div className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 md:block md:border-0 md:bg-transparent md:p-0">
            <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-navy-100 bg-white text-electric-600 shadow-sm">
              <Icon name={step.icon} className="h-6 w-6" />
            </span>
            <div className="md:mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-300">Step {i + 1}</p>
              <h3 className="mt-1 text-xl font-semibold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-500">{step.body}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
