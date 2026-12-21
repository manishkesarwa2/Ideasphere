import { ImageResponse } from "next/og";
import { MARK_ARCS } from "@/components/ui/Logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#0a1028" }}>
        <svg width="120" height="120" viewBox="0 0 32 32">
          <g fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" transform="rotate(-12 16 16)">
            {MARK_ARCS.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <circle cx="16" cy="16" r="4" fill="#5f85ff" />
        </svg>
      </div>
    ),
    size
  );
}
