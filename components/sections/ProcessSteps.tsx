import Reveal from "@/components/ui/Reveal";
import { processSteps } from "@/data/site";

/** Five-step delivery model as a numbered, hairline-divided row. */
export default function ProcessSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
  const light = tone === "light";
  return (
    <ol className={`grid border-t md:grid-cols-5 ${light ? "border-navy-200" : "border-white/15"}`}>
      {processSteps.map((step, i) => (
        <Reveal
          as="li"
          key={step.title}
          delay={i * 70}
          className={`border-b py-6 md:border-b-0 md:py-8 md:pr-6 ${i > 0 ? (light ? "md:border-l md:border-navy-200 md:pl-6" : "md:border-l md:border-white/15 md:pl-6") : ""} ${light ? "border-navy-200" : "border-white/15"}`}
        >
          <div className="flex gap-5 md:block">
            <span className={`pt-1.5 font-mono text-xs md:pt-0 ${light ? "text-electric-600" : "text-electric-300"}`}>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className={`text-xl font-medium tracking-tight md:mt-6 ${light ? "text-navy-950" : "text-white"}`}>{step.title}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${light ? "text-navy-600" : "text-navy-200"}`}>{step.body}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
