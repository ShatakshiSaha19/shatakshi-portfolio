import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0b0b0f",
        color: "#c6ff3d",
        fontSize: 92,
        fontStyle: "italic",
        fontFamily: "serif",
        letterSpacing: -4,
      }}
    >
      SS
    </div>,
    size,
  );
}
