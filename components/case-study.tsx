"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useLanguage, useTranslations } from "@/contexts/LanguageContext"
import type { Project } from "@/lib/projects-data"
import { caseStudies } from "@/lib/case-studies"
import ProjectMockup from "@/components/project-mockup"
import Magnetic from "@/components/magnetic"

const ease = [0.22, 1, 0.36, 1] as const

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease },
} as const

export default function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const t = useTranslations()
  const { language } = useLanguage()
  const study = caseStudies[project.slug]
  const color = project.color ?? "#2f6bff"
  const p = t.projects
  const hasContrib = !!study?.contributions?.[language]?.length
  const hasHighlights = !!study && study.highlights[language].length > 0
  const num = (n: number) => String(n).padStart(2, "0")

  return (
    <article className="relative overflow-hidden px-5 pb-32 pt-32 md:px-10 md:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]"
        style={{ background: `radial-gradient(900px circle at 80% 0%, ${color}30, transparent 65%)` }}
      />

      <div className="relative mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease, delay: 0.4 }}>
          <Link href="/projects" className="mono group inline-flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-500 transition-colors hover:text-white">
            <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span> {p?.back}
          </Link>
        </motion.div>

        <h1 className="display mt-8 overflow-hidden pb-3 text-[clamp(3.2rem,12vw,11rem)]">
          <motion.span
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.45 }}
            className="inline-block"
            style={{ backgroundImage: `linear-gradient(100deg, #fff 35%, ${color})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
          >
            {project.title}
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.75 }}
          className="mt-6 flex flex-wrap items-center gap-3"
        >
          {project.tags.map((tag) => (
            <span key={tag} className="mono rounded-full border px-3 py-1 text-[11px] uppercase tracking-wider text-neutral-200" style={{ borderColor: `${color}55`, background: `${color}12` }}>
              {tag}
            </span>
          ))}
          {study?.academic && <span className="mono rounded-full border border-white/15 px-3 py-1 text-[11px] uppercase tracking-wider text-neutral-400">{p?.academic}</span>}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.9 }}
          className="mx-auto mt-14 max-w-5xl"
        >
          <ProjectMockup project={project} color={color} priority />
        </motion.div>

        <div className="mx-auto mt-24 grid max-w-5xl gap-14 md:grid-cols-[1fr_2fr]">
          <motion.h2 {...reveal} className="mono text-xs uppercase tracking-widest text-neutral-500">
            (01) — {p?.overview}
          </motion.h2>
          <motion.div {...reveal}>
            <p className="display text-[clamp(1.4rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.02em] text-neutral-100">{project.description[language]}</p>
            {(study?.role || study?.period) && (
              <dl className="mono mt-8 grid grid-cols-1 gap-5 border-t border-white/10 pt-6 text-xs uppercase tracking-wider sm:grid-cols-2">
                {study.role && (
                  <div>
                    <dt className="mb-1 text-neutral-500">{p?.role}</dt>
                    <dd className="normal-case tracking-normal text-neutral-200">{study.role[language]}</dd>
                  </div>
                )}
                {study.period && (
                  <div>
                    <dt className="mb-1 text-neutral-500">{p?.period}</dt>
                    <dd className="normal-case tracking-normal text-neutral-200">{study.period[language]}</dd>
                  </div>
                )}
              </dl>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.04]"
                  style={{ background: color }}
                >
                  {p?.visit} ↗
                </a>
              </Magnetic>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-6 py-3 text-sm text-neutral-200 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-2)]"
              >
                GitHub
              </a>
            </div>
          </motion.div>
        </div>

        {hasContrib && study?.contributions && (
          <div className="mx-auto mt-24 max-w-5xl">
            <motion.h2 {...reveal} className="mono mb-10 text-xs uppercase tracking-widest text-neutral-500">
              ({num(2)}) — {p?.contributions}
            </motion.h2>
            <ul className="border-t border-white/10">
              {study.contributions[language].map((c, i) => (
                <motion.li key={c} {...reveal} transition={{ ...reveal.transition, delay: i * 0.05 }} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/10 py-6 md:grid-cols-[4rem_1fr]">
                  <span className="mono text-xs" style={{ color }}>
                    {num(i + 1)}
                  </span>
                  <p className="text-[17px] leading-relaxed text-neutral-200 md:text-xl">{c}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {study && study.highlights[language].length > 0 && (
          <div className="mx-auto mt-24 max-w-5xl">
            <motion.h2 {...reveal} className="mono mb-10 text-xs uppercase tracking-widest text-neutral-500">
              ({num(2 + (hasContrib ? 1 : 0))}) — {p?.highlights}
            </motion.h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {study.highlights[language].map((h, i) => (
                <motion.li
                  key={h}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: (i % 2) * 0.08 }}
                  className="group relative rounded-xl border border-white/10 bg-[#0b0b0b] p-6 transition-colors duration-500 hover:border-white/25"
                >
                  <span className="mono mb-4 block text-xs" style={{ color }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[15px] leading-relaxed text-neutral-300">{h}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {study && study.repos.length > 0 && (
          <div className="mx-auto mt-24 max-w-5xl">
            <motion.h2 {...reveal} className="mono mb-10 text-xs uppercase tracking-widest text-neutral-500">
              ({num(2 + (hasContrib ? 1 : 0) + (hasHighlights ? 1 : 0))}) — {p?.components}
            </motion.h2>
            <ul className="border-t border-white/10">
              {study.repos.map((r, i) => (
                <motion.li key={r.name} {...reveal} transition={{ ...reveal.transition, delay: i * 0.04 }} className="border-b border-white/10">
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[1fr_auto] items-center gap-4 py-5 md:grid-cols-[1.2fr_1.5fr_7rem_auto]">
                    <span className="display text-xl text-neutral-200 transition-all duration-500 group-hover:translate-x-2 group-hover:text-white md:text-2xl">{r.name}</span>
                    <span className="hidden text-sm text-neutral-500 md:block">{r.note?.[language]}</span>
                    <span className="mono hidden text-xs uppercase tracking-wider text-neutral-500 md:block">{r.lang}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-neutral-400 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[var(--accent)] group-hover:text-black">
                      ↗
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {study && study.repos.length === 0 && study.highlights[language].length < 3 && (
          <p className="serif-i mx-auto mt-24 max-w-5xl text-2xl text-neutral-600">{p?.noDetails}</p>
        )}

        <motion.div {...reveal} className="mx-auto mt-32 max-w-5xl">
          <Link href={`/projects/${next.slug}`} className="group block border-t border-white/10 pt-10">
            <p className="mono mb-4 text-xs uppercase tracking-widest text-neutral-500">{p?.next}</p>
            <span className="display flex items-center justify-between gap-6 text-[clamp(2.6rem,8vw,7rem)] text-neutral-300 transition-colors duration-500 group-hover:text-white">
              {next.title}
              <span className="text-[0.6em] transition-transform duration-500 group-hover:translate-x-3" style={{ color: next.color ?? "var(--accent)" }}>
                →
              </span>
            </span>
          </Link>
        </motion.div>
      </div>
    </article>
  )
}
