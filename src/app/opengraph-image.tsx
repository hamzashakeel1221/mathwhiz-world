import { ImageResponse } from "next/og";

export const alt = "MathWhiz World Academy: online O-Level & IGCSE Maths tuition";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "linear-gradient(135deg, #0b2552 0%, #0f3166 55%, #10626e 100%)",
        color: "white",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 28, color: "#9fe4e6", letterSpacing: 2 }}>
        Understand. Practice. Apply. Succeed.
      </div>
      <div style={{ fontSize: 84, fontWeight: 800, marginTop: 20, lineHeight: 1.05 }}>MathWhiz</div>
      <div style={{ fontSize: 84, fontWeight: 800, color: "#62cfd6", lineHeight: 1.05 }}>
        World Academy
      </div>
      <div
        style={{
          marginTop: 36,
          fontSize: 30,
          background: "#fbbf4a",
          color: "#071834",
          padding: "12px 28px",
          borderRadius: 999,
          alignSelf: "flex-start",
          fontWeight: 700,
        }}
      >
        One-to-One Online Maths · Year 4 – 11
      </div>
    </div>,
    size,
  );
}
