import type { ReactNode } from "react";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "dark",
  align = "left",
  as: Heading = "h2",
  className = "",
  id,
}: {
  eyebrow?: string;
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
        <p className={`eyebrow mb-4 ${onDark ? "text-electric-300" : "text-electric-600"}`}>
          <span className={`h-px w-6 ${onDark ? "bg-electric-400" : "bg-electric-500"}`} aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <Heading
        id={id}
        className={`text-3xl font-semibold leading-[1.16] sm:text-4xl lg:text-[2.75rem] ${
          onDark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </Heading>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed ${onDark ? "text-navy-200" : "text-navy-500"}`}>{intro}</p>
      )}
    </div>
  );
}
