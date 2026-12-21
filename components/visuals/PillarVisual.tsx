import type { PillarSlug } from "@/data/site";

/**
 * A distinct, lightweight diagram for each service pillar.
 * Drawn in SVG so it stays sharp, small and on-brand.
 */
export default function PillarVisual({ slug, className = "" }: { slug: PillarSlug; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-navy-900 ${className}`} aria-hidden="true">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <svg viewBox="0 0 320 180" className="relative h-full w-full">
        {slug === "ai-automation" && <Automation />}
        {slug === "product-development" && <Product />}
        {slug === "growth-marketing" && <B2B />}
      </svg>
    </div>
  );
}

function Automation() {
  const box = "fill-navy-800 stroke-white/20";
  return (
    <g fontFamily="inherit" fontSize="10.5" fill="#c5cfe0">
      <g strokeWidth="1">
        <rect x="18" y="72" width="62" height="36" rx="8" className={box} />
        <rect x="129" y="62" width="62" height="56" rx="12" fill="#3b64ff" fillOpacity="0.18" stroke="#5f85ff" />
        <rect x="240" y="30" width="62" height="32" rx="8" className={box} />
        <rect x="240" y="74" width="62" height="32" rx="8" className={box} />
        <rect x="240" y="118" width="62" height="32" rx="8" className={box} />
      </g>
      <g stroke="#5f85ff" strokeOpacity="0.7" fill="none" strokeWidth="1.2">
        <path d="M80 90 H129" />
        <path d="M191 82 C215 82 215 46 240 46" />
        <path d="M191 90 H240" />
        <path d="M191 98 C215 98 215 134 240 134" />
      </g>
      <circle cx="104" cy="90" r="3" fill="#8eabff" />
      <text x="49" y="93" textAnchor="middle">Trigger</text>
      <text x="160" y="87" textAnchor="middle" fill="#fff" fontWeight="600">AI agent</text>
      <text x="160" y="100" textAnchor="middle" fontSize="9">decides & acts</text>
      <text x="271" y="49" textAnchor="middle">CRM</text>
      <text x="271" y="93" textAnchor="middle">Support</text>
      <text x="271" y="137" textAnchor="middle">Reports</text>
    </g>
  );
}

function Product() {
  return (
    <g>
      <rect x="40" y="26" width="200" height="128" rx="10" fill="#0f1738" stroke="#ffffff" strokeOpacity="0.15" />
      <rect x="40" y="26" width="200" height="18" rx="10" fill="#18224f" />
      <circle cx="52" cy="35" r="2.5" fill="#9775ff" />
      <circle cx="61" cy="35" r="2.5" fill="#5f85ff" />
      <circle cx="70" cy="35" r="2.5" fill="#8392cf" />
      <rect x="52" y="54" width="44" height="88" rx="5" fill="#18224f" />
      <rect x="104" y="54" width="124" height="38" rx="5" fill="#7c4dff" fillOpacity="0.22" stroke="#9775ff" strokeOpacity="0.5" />
      <rect x="104" y="100" width="58" height="42" rx="5" fill="#18224f" />
      <rect x="170" y="100" width="58" height="42" rx="5" fill="#18224f" />
      <path d="M112 82 l14 -10 l12 6 l16 -14 l14 8 l16 -10 l20 8" fill="none" stroke="#b6a3ff" strokeWidth="1.5" />
      <rect x="228" y="70" width="62" height="98" rx="12" fill="#0a1028" stroke="#ffffff" strokeOpacity="0.2" />
      <rect x="236" y="84" width="46" height="26" rx="4" fill="#3b64ff" fillOpacity="0.35" />
      <rect x="236" y="116" width="46" height="6" rx="3" fill="#24326d" />
      <rect x="236" y="127" width="32" height="6" rx="3" fill="#24326d" />
      <rect x="236" y="146" width="46" height="12" rx="6" fill="#5f85ff" />
    </g>
  );
}

function B2B() {
  const stages = [
    { w: 240, label: "Visibility · SEO, GEO & social" },
    { w: 196, label: "Engagement · content & ads" },
    { w: 150, label: "Leads & first purchases" },
    { w: 104, label: "Revenue" },
  ];
  return (
    <g fontSize="10.5" fontFamily="inherit">
      {stages.map((s, i) => (
        <g key={s.label}>
          <rect
            x={(320 - s.w) / 2}
            y={22 + i * 36}
            width={s.w}
            height="26"
            rx="13"
            fill="#22d3ee"
            fillOpacity={0.08 + i * 0.08}
            stroke="#67e8f9"
            strokeOpacity={0.25 + i * 0.15}
          />
          <text x="160" y={38.5 + i * 36} textAnchor="middle" fill={i === 3 ? "#fff" : "#c5cfe0"} fontWeight={i === 3 ? 600 : 400}>
            {s.label}
          </text>
        </g>
      ))}
    </g>
  );
}
