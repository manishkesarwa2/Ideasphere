/**
 * Ideasphere logo.
 * Mark: three arcs (Build, Automate, Grow) forming a sphere around a core idea.
 * Wordmark: lowercase "ideasphere" set in the brand sans.
 */
export const MARK_ARCS = [
  "M17.91 5.17A11 11 0 0 1 26.34 19.76",
  "M24.43 23.07A11 11 0 0 1 7.57 23.07",
  "M5.66 19.76A11 11 0 0 1 14.09 5.17",
];

export function LogoMark({
  className = "h-8 w-8",
  ring = "currentColor",
  core = "#5f85ff",
}: {
  className?: string;
  ring?: string;
  core?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke={ring} strokeWidth="3.6" strokeLinecap="round" transform="rotate(-12 16 16)">
        {MARK_ARCS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <circle cx="16" cy="16" r="4" fill={core} />
    </svg>
  );
}

export default function Logo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const onDark = tone === "light";
  return (
    <span className={`inline-flex items-center gap-2.5 ${onDark ? "text-white" : "text-navy-950"} ${className}`}>
      <LogoMark className="h-[30px] w-[30px]" core={onDark ? "#5f85ff" : "#3b64ff"} />
      <span className="text-[1.45rem] font-medium leading-none tracking-[-0.045em]">ideasphere</span>
    </span>
  );
}
