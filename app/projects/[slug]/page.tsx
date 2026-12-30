import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { projectsData } from "@/lib/projects-data"
import CaseStudy from "@/components/case-study"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projectsData.find((p) => p.slug === slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description.es,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: `${project.title} — Nicolas Vera`, description: project.description.es, type: "article" },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = projectsData.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const next = projectsData[(index + 1) % projectsData.length]
  return <CaseStudy project={projectsData[index]} next={next} />
}
