import { ImageResponse } from "next/og";
import { identity } from "@/data/portfolio";

export const alt = `Beyond Code: travels of ${identity.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const pins = [
    [180, 140], [420, 90], [610, 200], [300, 330], [820, 120], [980, 260], [720, 380], [1040, 470],
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0b0b0f, #161a0e)",
          color: "#ede8df",
          padding: 64,
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {pins.map(([x, y], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: i % 3 === 0 ? 12 : 7,
              height: i % 3 === 0 ? 12 : 7,
              borderRadius: 99,
              background: i % 3 === 0 ? "#c6ff3d" : "rgba(237,232,223,0.4)",
            }}
          />
        ))}
        <div style={{ display: "flex", fontSize: 22, color: "#8f8a81", fontFamily: "monospace" }}>
          <span style={{ color: "#c6ff3d", marginRight: 12 }}>&gt;</span> retrieved: life/travels.md · similarity 0.99
        </div>
        <div style={{ display: "flex", fontSize: 150, lineHeight: 0.9, letterSpacing: -6, fontFamily: "serif" }}>
          Beyond&nbsp;<span style={{ fontStyle: "italic", color: "#8f8a81" }}>Code</span>
          <span style={{ color: "#c6ff3d" }}>.</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#8f8a81" }}>
          Trips, people and places: the moments between the commits.
        </div>
      </div>
    ),
    size,
  );
}
