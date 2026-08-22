import { ImageResponse } from "next/og";

export const alt = "Rahul Kotak — Visual Art Director and Senior AI Filmmaker";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#111111",
        color: "#f7f7f3",
        padding: "64px 72px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24 }}>
        <strong style={{ fontSize: 34 }}>RAHUL KOTAK</strong>
        <span style={{ color: "#c9fe53" }}>DUBAI · AVAILABLE WORLDWIDE</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.02, letterSpacing: -3 }}>
          <span>CINEMATIC PRODUCT FILMS</span>
          <span>FOR BRANDS THAT MOVE FAST.</span>
        </div>
        <div style={{ fontSize: 25, color: "#b8b8b3" }}>
          Visual Art Director &amp; Senior AI Filmmaker
        </div>
      </div>
      <div style={{ height: 12, width: "100%", background: "#c9fe53" }} />
    </div>,
    size,
  );
}
