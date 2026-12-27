import { ImageResponse } from "next/og"

export const alt = "Nicolás Vera — Software Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          padding: 72,
          backgroundColor: "#050505",
          backgroundImage: "radial-gradient(circle at 85% 10%, rgba(47,107,255,0.45), rgba(5,5,5,0) 60%)",
          color: "#f5f5f5",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#8a8a8a" }}>Portfolio 2026</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 0.95 }}>Nicolás Vera</div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 54,
              background: "linear-gradient(100deg, #2f6bff, #36d1ff)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Software Engineer · Full Stack
          </div>
        </div>
      </div>
    ),
    size,
  )
}
