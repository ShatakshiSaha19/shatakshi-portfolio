import { ImageResponse } from "next/og";
import { identity } from "@/data/portfolio";

export const alt = `${identity.name} — Full-stack & AI engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** OG card in the site's language: a retrieval result for "who is shatakshi?". */
export default function OpengraphImage() {
  const dots = Array.from({ length: 90 }, (_, i) => {
    const a = Math.sin(i * 12.9898) * 43758.5453;
    const b = Math.sin(i * 78.233) * 12543.123;
    return { x: 760 + (a - Math.floor(a) - 0.5) * 760, y: 315 + (b - Math.floor(b) - 0.5) * 520, acc: i % 13 === 0 };
  });
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0b0b0f",
        color: "#ede8df",
        padding: 64,
        position: "relative",
        fontFamily: "sans-serif",
      }}
    >
      {dots.map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: d.x,
            top: d.y,
            width: d.acc ? 8 : 5,
            height: d.acc ? 8 : 5,
            borderRadius: 99,
            background: d.acc ? "#c6ff3d" : "rgba(237,232,223,0.28)",
          }}
        />
      ))}
      <div style={{ display: "flex", fontSize: 22, color: "#8f8a81", fontFamily: "monospace" }}>
        <span style={{ color: "#c6ff3d", marginRight: 12 }}>&gt;</span> retrieved: about.md · similarity 0.99
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 128, lineHeight: 0.95, letterSpacing: -5, fontFamily: "serif" }}>Shatakshi</div>
        <div
          style={{
            display: "flex",
            fontSize: 128,
            lineHeight: 0.95,
            letterSpacing: -5,
            fontFamily: "serif",
            fontStyle: "italic",
            color: "#8f8a81",
            paddingLeft: 140,
          }}
        >
          Saha<span style={{ color: "#c6ff3d" }}>.</span>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            border: "1px solid rgba(237,232,223,0.25)",
            borderRadius: 18,
            padding: "18px 26px",
            fontSize: 28,
            fontFamily: "monospace",
            background: "#131318",
          }}
        >
          who is shatakshi?
          <span style={{ width: 14, height: 30, background: "#c6ff3d", marginLeft: 8 }} />
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#8f8a81" }}>Full-stack & AI engineer · CSE &apos;27</div>
      </div>
    </div>,
    size,
  );
}
