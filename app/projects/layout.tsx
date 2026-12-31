import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Proyectos web, móviles e IoT de Nicolas Vera: CargaSafe, Connectly, NutriGain, GeOps, GeoEntry y Smart Garden.",
  alternates: { canonical: "/projects" },
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children
}
