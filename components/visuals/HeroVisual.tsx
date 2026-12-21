/**
 * Hero composition: the "Ideasphere" — a core sphere with orbiting
 * capabilities (AI, Build, Automate, Grow). Pure SVG + CSS, no images.
 */
const nodes = [
  { label: "AI", sub: "Intelligent agents", x: "8%", y: "20%" },
  { label: "Build", sub: "Digital products", x: "64%", y: "6%" },
  { label: "Automate", sub: "Operations", x: "66%", y: "70%" },
  { label: "Grow", sub: "Customer acquisition", x: "2%", y: "74%" },
];

export default function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]" role="img" aria-label="Diagram of the Ideasphere approach: AI, Build, Automate and Grow orbiting a single business core">
      <svg viewBox="0 0 560 560" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="hv-core" cx="38%" cy="32%" r="75%">
            <stop offset="0" stopColor="#b9ccff" />
            <stop offset="0.35" stopColor="#5f85ff" />
            <stop offset="0.75" stopColor="#5b22d0" />
            <stop offset="1" stopColor="#1c2f7b" />
          </radialGradient>
          <radialGradient id="hv-halo" cx="50%" cy="50%" r="50%">
            <stop offset="0.55" stopColor="#3b64ff" stopOpacity="0.22" />
            <stop offset="1" stopColor="#3b64ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hv-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8eabff" stopOpacity="0.7" />
            <stop offset="1" stopColor="#9775ff" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <circle cx="280" cy="280" r="250" fill="url(#hv-halo)" />

        {/* Static guide rings */}
        <circle cx="280" cy="280" r="235" fill="none" stroke="white" strokeOpacity="0.06" />
        <circle cx="280" cy="280" r="175" fill="none" stroke="white" strokeOpacity="0.08" strokeDasharray="2 6" />

        {/* Slow rotating orbit groups */}
        <g className="origin-center animate-orbit-slow" style={{ transformOrigin: "280px 280px" }}>
          <ellipse cx="280" cy="280" rx="235" ry="92" fill="none" stroke="url(#hv-ring)" strokeWidth="1.2" transform="rotate(-24 280 280)" />
          <circle cx="495" cy="190" r="5" fill="#b9ccff" />
        </g>
        <g className="origin-center animate-orbit-slower" style={{ transformOrigin: "280px 280px" }}>
          <ellipse cx="280" cy="280" rx="210" ry="120" fill="none" stroke="url(#hv-ring)" strokeWidth="1" transform="rotate(32 280 280)" />
          <circle cx="110" cy="190" r="4" fill="#9775ff" />
        </g>

        {/* Core */}
        <circle cx="280" cy="280" r="108" fill="url(#hv-core)" />
        <circle cx="280" cy="280" r="108" fill="none" stroke="white" strokeOpacity="0.25" />
        {/* Latitude lines give the sphere form */}
        <g fill="none" stroke="white" strokeOpacity="0.16">
          <ellipse cx="280" cy="280" rx="108" ry="34" />
          <ellipse cx="280" cy="280" rx="108" ry="72" />
          <ellipse cx="280" cy="280" rx="40" ry="108" />
          <ellipse cx="280" cy="280" rx="80" ry="108" />
        </g>
        <ellipse cx="245" cy="230" rx="34" ry="20" fill="white" fillOpacity="0.18" transform="rotate(-30 245 230)" />

        {/* Connectors to capability nodes */}
        <g stroke="#8eabff" strokeOpacity="0.35" strokeDasharray="3 5">
          <path d="M200 215 L120 150" />
          <path d="M350 200 L410 95" />
          <path d="M360 350 L430 420" />
          <path d="M205 350 L120 430" />
        </g>
      </svg>

      {nodes.map((n) => (
        <div
          key={n.label}
          className="absolute rounded-2xl border border-white/10 bg-navy-900/80 px-4 py-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur"
          style={{ left: n.x, top: n.y }}
        >
          <p className="font-display text-base font-semibold text-white">{n.label}</p>
          <p className="text-xs text-navy-200">{n.sub}</p>
        </div>
      ))}
    </div>
  );
}
