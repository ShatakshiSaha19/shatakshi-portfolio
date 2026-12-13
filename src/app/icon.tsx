import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0b0b0f",
        borderRadius: 14,
        color: "#c6ff3d",
        fontSize: 34,
        fontWeight: 700,
        letterSpacing: -2,
        fontStyle: "italic",
        fontFamily: "serif",
      }}
    >
      SS
    </div>,
    size,
  );
}
