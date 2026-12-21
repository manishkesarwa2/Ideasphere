import { ImageResponse } from "next/og";
import { MARK_ARCS } from "@/components/ui/Logo";

export const alt = "Ideasphere: AI. Build. Automate. Grow.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social sharing image, generated at build time (no image assets needed). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          color: "white",
          backgroundColor: "#060a1c",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(124,77,255,0.45) 0%, rgba(6,10,28,0) 55%), radial-gradient(circle at 0% 0%, rgba(59,100,255,0.45) 0%, rgba(6,10,28,0) 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 32 32">
            <g fill="none" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" transform="rotate(-12 16 16)">
              {MARK_ARCS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
            <circle cx="16" cy="16" r="4" fill="#5f85ff" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: -2 }}>ideasphere</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>
            Ideas into intelligent products. Technology into growth.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#b9ccff", letterSpacing: 2 }}>AI. Build. Automate. Grow.</div>
        </div>
      </div>
    ),
    size
  );
}
