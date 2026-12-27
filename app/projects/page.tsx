"use client"

import { useState, useMemo } from "react"
import { AnimatePresence, motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Search } from "lucide-react"
import { useLanguage, useTranslations } from "@/contexts/LanguageContext"
import { projectsData } from "@/lib/projects-data"

const PROJECTS_PER_PAGE = 12
const ease = [0.22, 1, 0.36, 1] as const

export default function ProjectsPage() {
  const t = useTranslations()
  const { language } = useLanguage()
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [showAllTags, setShowAllTags] = useState(false)
  const VISIBLE_TAGS = 12

  const allTags = useMemo(() => {
    const counts = new Map<string, number>()
    projectsData.forEach((project) => project.tags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1)))
    // most used first, then alphabetical
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag)
  }, [])

  const filteredProjects = useMemo(() => {
    const q = searchTerm.toLowerCase()
    return projectsData.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(q) ||
        project.description.es.toLowerCase().includes(q) ||
        project.description.en.toLowerCase().includes(q)
      const matchesTag = !selectedTag || project.tags.includes(selectedTag)
      return matchesSearch && matchesTag
    })
  }, [searchTerm, selectedTag])

  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE)
  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE
  const paginatedProjects = filteredProjects.slice(startIndex, startIndex + PROJECTS_PER_PAGE)

  const chip = (active: boolean) =>
    `relative rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
      active ? "border-transparent font-semibold text-black" : "border-white/15 text-neutral-400 hover:border-[var(--accent)] hover:text-white"
    }`

  const pillSpring = { type: "spring", stiffness: 420, damping: 34 } as const

  return (
    <section className="min-h-screen px-5 pb-32 pt-36 md:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.5 }}
          className="mono mb-6 text-xs uppercase tracking-widest text-neutral-500"
        >
          {filteredProjects.length} {filteredProjects.length === 1 ? t.projects?.foundSingular : t.projects?.found}
        </motion.p>

        <h1 className="display mb-14 overflow-hidden pb-2 text-[clamp(3rem,10vw,9rem)] text-neutral-100">
          <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.45 }} className="inline-block">
            {t.projects?.title}
          </motion.span>
        </h1>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.65 }}>
          <div className="relative mb-6">
            <Search className="absolute left-0 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              placeholder={t.projects?.search}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setCurrentPage(1)
              }}
              className="w-full border-b border-white/15 bg-transparent py-4 pl-9 text-lg text-neutral-100 outline-none transition-colors placeholder:text-neutral-600 focus:border-[var(--accent)]"
            />
          </div>

          <div className="mb-14 flex flex-wrap gap-2">
            {[null, ...(showAllTags ? allTags : allTags.slice(0, VISIBLE_TAGS))].map((tag) => {
              const active = selectedTag === tag
              return (
                <button
                  key={tag ?? "all"}
                  onClick={() => {
                    setSelectedTag(tag === null ? null : selectedTag === tag ? null : tag)
                    setCurrentPage(1)
                  }}
                  className={chip(active)}
                >
                  {active && <motion.span layoutId="tag-pill" transition={pillSpring} className="absolute inset-0 rounded-full bg-[image:var(--grad)]" />}
                  <span className="relative">{tag ?? t.projects?.all}</span>
                </button>
              )
            })}
            {allTags.length > VISIBLE_TAGS && (
            <button onClick={() => setShowAllTags((v) => !v)} className="mono rounded-full px-4 py-2 text-xs uppercase tracking-widest text-neutral-500 transition-colors hover:text-[var(--accent-2)]">
              {showAllTags ? "−" : `+${allTags.length - VISIBLE_TAGS}`}
            </button>
            )}
          </div>
        </motion.div>

        {paginatedProjects.length > 0 ? (
          <motion.div layout className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {paginatedProjects.map((project, index) => {
                const color = project.color ?? "#2f6bff"
                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.6, ease, delay: Math.min(index, 8) * 0.05 }}
                    whileHover={{ y: -6 }}
                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0b] transition-[border-color,box-shadow] duration-500 hover:border-[var(--accent)]/60 hover:shadow-[0_30px_80px_-30px_var(--accent)]"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={400}
                        height={200}
                        priority={index === 0}
                        className="h-full w-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.07]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-transparent to-transparent" />
                      <span className="mono absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[10px] uppercase tracking-widest text-neutral-300 backdrop-blur-md">
                        {String(project.id).padStart(2, "0")}
                      </span>
                      {project.color && (
                        <span className="absolute right-4 top-4 h-2.5 w-2.5 rounded-full" style={{ background: color, boxShadow: `0 0 14px ${color}` }} />
                      )}
                    </div>

                    <div className="p-6">
                      <h2 className="display mb-3 text-3xl text-neutral-100"><Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-10 after:content-['']">{project.title}</Link></h2>
                      <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-neutral-500">{project.description[language]}</p>

                      <div className="mb-5 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <button
                            key={tag}
                            onClick={() => {
                              setSelectedTag(tag)
                              setCurrentPage(1)
                            }}
                            className="mono relative z-20 rounded-full border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-neutral-400 transition-colors hover:border-[var(--accent)] hover:text-white"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/l relative z-20 inline-flex items-center gap-2 text-neutral-200 transition-colors hover:text-[var(--accent-2)]"
                        >
                          {t.projects?.visit}
                          <span className="transition-transform duration-300 group-hover/l:-translate-y-0.5 group-hover/l:translate-x-1">↗</span>
                        </a>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mono relative z-20 text-xs uppercase tracking-widest text-neutral-500 transition-colors hover:text-white"
                        >
                          GitHub
                        </a>
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="py-24 text-center">
            <p className="serif-i text-3xl text-neutral-500">{t.projects?.none}</p>
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="rounded-full border border-white/15 px-6 py-2.5 text-sm text-neutral-300 transition-colors hover:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-30"
            >
              {t.projects?.previous}
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button key={page} onClick={() => setCurrentPage(page)} className={chip(currentPage === page)}>
                {currentPage === page && <motion.span layoutId="page-pill" transition={pillSpring} className="absolute inset-0 rounded-full bg-[image:var(--grad)]" />}
                <span className="relative">{page}</span>
              </button>
            ))}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-full border border-white/15 px-6 py-2.5 text-sm text-neutral-300 transition-colors hover:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-30"
            >
              {t.projects?.next}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
