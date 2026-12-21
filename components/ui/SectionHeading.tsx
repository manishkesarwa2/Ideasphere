import type { ReactNode } from "react";

/**
 * Section heading with an optional monospaced index label, e.g. "01 / What we do".
 */
export default function SectionHeading({
  eyebrow,
  index,
  title,
  intro,
  tone = "dark",
  align = "left",
  as: Heading = "h2",
  className = "",
  id,
}: {
  eyebrow?: string;
  index?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
  id?: string;
}) {
  const onDark = tone === "dark";
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p className={`eyebrow mb-5 ${onDark ? "text-navy-300" : "text-navy-400"}`}>
          {index && <span className={onDark ? "text-electric-300" : "text-electric-600"}>{index}</span>}
          {index && <span aria-hidden="true">/</span>}
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={`text-[2rem] font-medium leading-[1.1] tracking-[-0.025em] sm:text-[2.6rem] lg:text-[3.1rem] ${
          onDark ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </Heading>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed ${onDark ? "text-navy-200" : "text-navy-600"}`}>{intro}</p>
      )}
    </div>
  );
}
