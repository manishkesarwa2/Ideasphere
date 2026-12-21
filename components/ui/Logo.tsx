/** Ideasphere wordmark with an orbit mark. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5f85ff" />
            <stop offset="1" stopColor="#9775ff" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="9" fill="url(#logo-g)" />
        <ellipse cx="16" cy="16" rx="14.5" ry="5.5" fill="none" stroke="#b9ccff" strokeOpacity=".7" strokeWidth="1.3" transform="rotate(-28 16 16)" />
        <circle cx="28" cy="9.6" r="2" fill="#fff" />
      </svg>
      <span className="font-display text-[1.35rem] font-semibold tracking-tight text-white">Ideasphere</span>
    </span>
  );
}
