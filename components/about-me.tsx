"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { useTranslations } from "@/contexts/LanguageContext"
import { projectsData } from "@/lib/projects-data"
import { certificationsData } from "@/components/certifications"
import { skillCategories } from "@/components/skills"
import CountUp from "@/components/count-up"
import CvViewer from "@/components/cv-viewer"
import NowCard from "@/components/now-card"

const STATS = [
  { key: "projects", value: projectsData.length },
  { key: "certs", value: Object.values(certificationsData).reduce((n, c) => n + c.certificates.length, 0) },
  { key: "tech", value: Object.values(skillCategories).reduce((n, c) => n + c.length, 0) },
] as const

const SOCIAL = [
  { label: "GitHub", href: "https://github.com/nicxlxs" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nicolas-vera-618843459/" },
  { label: "Instagram", href: "https://www.instagram.com/_nixl.vx/" },
]

function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  // starts at #767676 (4.5:1 on black) so unrevealed words still pass contrast checks
  const color = useTransform(progress, range, ["#767676", "#f5f5f5"])
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ color }}>{children}</motion.span>
    </span>
  )
}

export default function AboutMe() {
  const t = useTranslations()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] })
  const words: string[] = (t.aboutMe?.description ?? "").split(" ")

  return (
    <section ref={ref} id="about" className="relative px-5 py-32 md:px-10 md:py-52">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_3fr]">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mono text-xs uppercase tracking-widest text-neutral-500"
        >
          (01) — {t.aboutMe?.title}
        </motion.p>

        <div>
          <p className="display text-[clamp(1.7rem,4.2vw,3.8rem)] leading-[1.08] tracking-[-0.03em] text-neutral-100">
            {words.map((w, i) => {
              const start = i / words.length
              return (
                <Word key={i} range={[start, Math.min(1, start + 1.5 / words.length)]} progress={scrollYProgress}>
                  {w}
                </Word>
              )
            })}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 grid max-w-3xl gap-8 border-t border-white/10 pt-8 sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <p className="mono mb-3 text-[11px] uppercase tracking-widest text-neutral-500">{t.aboutMe?.educationTitle}</p>
              <p className="display text-2xl text-neutral-100 md:text-3xl">{t.aboutMe?.school}</p>
              <p className="mt-2 text-[15px] text-neutral-400">{t.aboutMe?.degree}</p>
              <p className="mono mt-3 text-xs uppercase tracking-wider text-[var(--accent-2)]">
                {t.aboutMe?.graduation} · {t.aboutMe?.location}
              </p>
            </div>
            <div>
              <p className="mono mb-3 text-[11px] uppercase tracking-widest text-neutral-500">{t.aboutMe?.languagesTitle}</p>
              <p className="text-[15px] text-neutral-300">{t.aboutMe?.languages}</p>
            </div>
            <div>
              <p className="mono mb-3 text-[11px] uppercase tracking-widest text-neutral-500">{t.aboutMe?.interestsTitle}</p>
              <ul className="flex flex-wrap gap-2">
                {(t.aboutMe?.interests as string[] | undefined)?.map((i) => (
                  <li key={i} className="rounded-full border border-white/15 px-3 py-1 text-xs text-neutral-300">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <dl className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {STATS.map((s) => (
              <div key={s.key}>
                <dd className="display grad-text text-[clamp(2.4rem,6vw,4.5rem)]">
                  <CountUp to={s.value} />
                </dd>
                <dt className="mono mt-2 text-[11px] uppercase tracking-widest text-neutral-500">{t.aboutMe?.stats?.[s.key]}</dt>
              </div>
            ))}
          </dl>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-14 flex flex-wrap items-center gap-3"
          >
            <CvViewer />
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/15 px-6 py-3 text-sm text-neutral-300 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {s.label} ↗
              </a>
            ))}
          </motion.div>

          <NowCard />
        </div>
      </div>
    </section>
  )
}
