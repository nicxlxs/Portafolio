import { ImageResponse } from "next/og"
import { projectsData } from "@/lib/projects-data"

export const alt = "Proyecto — Nicolás Vera"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projectsData.find((p) => p.slug === slug)
  const color = project?.color ?? "#2f6bff"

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
          backgroundImage: `radial-gradient(circle at 85% 10%, ${color}66, rgba(5,5,5,0) 60%)`,
          color: "#f5f5f5",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, textTransform: "uppercase", color: "#8a8a8a" }}>Nicolás Vera — Case study</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 170, fontWeight: 700, letterSpacing: -7, lineHeight: 0.95 }}>{project?.title ?? "Proyecto"}</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 36, color: "#b5b5b5" }}>{project?.tags.join("  ·  ")}</div>
        </div>
      </div>
    ),
    size,
  )
}
