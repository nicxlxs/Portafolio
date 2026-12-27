"use client"

import { useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { useLanguage, useTranslations } from "@/contexts/LanguageContext"
import { projectsData, type Project } from "@/lib/projects-data"
import Magnetic from "@/components/magnetic"

const ease = [0.22, 1, 0.36, 1] as const

const host = (url: string) => {
  try {
    return new URL(url).host
  } catch {
    return url
  }
}

/** Browser-window mockup that tilts in 3D toward the pointer. */
function Mockup({ project, color }: { project: Project; color: string }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 })
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 })
  const glowX = useMotionValue(50)
  const glowY = useMotionValue(30)
  const glow = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, ${color}33, transparent 60%)`

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 14)
    rx.set((0.5 - py) * 10)
    glowX.set(px * 100)
    glowY.set(py * 100)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div onPointerMove={move} onPointerLeave={leave} className="relative w-full [perspective:1400px]">
      <motion.a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.title}
        style={{ rotateX: rx, rotateY: ry, boxShadow: `0 40px 120px -30px ${color}66, 0 0 0 1px ${color}22` }}
        className="relative block overflow-hidden rounded-xl bg-[#0c0c0c] [transform-style:preserve-3d]"
      >
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#111] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="mono ml-3 truncate rounded-md bg-white/5 px-3 py-1 text-[11px] text-neutral-400">{host(project.link)}</span>
        </div>
        <div className="relative aspect-[16/10]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-1000 ease-out hover:scale-[1.04]"
          />
          <motion.div style={{ background: glow }} className="pointer-events-none absolute inset-0 mix-blend-screen" />
        </div>
      </motion.a>
    </div>
  )
}

function Scene({
  project,
  index,
  total,
  progress,
}: {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const { language } = useLanguage()
  const t = useTranslations()
  const color = project.color ?? "#2f6bff"
  const last = index === total - 1

  // While the next scene slides over this one, this scene recedes.
  const start = index / (total - 1)
  const end = (index + 1) / (total - 1)
  const scale = useTransform(progress, [start, end], [1, last ? 1 : 0.88])
  const dim = useTransform(progress, [start, end], [0, last ? 0 : 0.75])
  const imgY = useTransform(progress, [start - 1 / (total - 1), start], [60, 0])

  return (
    <div className="sticky top-0 h-[100svh] w-full">
      <motion.div
        style={{ scale, background: `radial-gradient(900px circle at 85% 20%, ${color}2e, transparent 60%), #070707` }}
        className="relative flex h-full w-full origin-top items-center overflow-hidden border-t border-white/10 px-5 md:px-10"
      >
        <motion.div style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-20 bg-black" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 pt-16 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:pt-0">
          <div className="relative z-10 order-2 lg:order-1">
            <p className="mono mb-5 flex items-center gap-3 text-xs uppercase tracking-widest text-neutral-400">
              <span className="h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 14px ${color}` }} />
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>

            <motion.h3
              initial={{ y: 70, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 1, ease }}
              className="display text-[clamp(3rem,9vw,7.5rem)]"
              style={{ backgroundImage: `linear-gradient(100deg, #fff 30%, ${color})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
            >
              {project.title}
            </motion.h3>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.9, ease, delay: 0.1 }}
              className="mt-5 line-clamp-4 max-w-md text-[15px] leading-relaxed text-neutral-400 md:line-clamp-none"
            >
              {project.description[language]}
            </motion.p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="mono rounded-full border px-3 py-1 text-[11px] uppercase tracking-wider text-neutral-200" style={{ borderColor: `${color}55`, background: `${color}12` }}>
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.04]"
                  style={{ background: color }}
                >
                  {t.projects?.viewMore} ↗
                </a>
              </Magnetic>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-6 py-3 text-sm text-neutral-200 transition-colors hover:bg-white hover:text-black"
              >
                GitHub
              </a>
            </div>
          </div>

          <motion.div style={{ y: imgY }} className="relative z-10 order-1 lg:order-2">
            <Mockup project={project} color={color} />
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default function Projects() {
  const t = useTranslations()
  const featured = projectsData.filter((p) => p.featured).slice(0, 4)
  const stackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] })

  return (
    <section id="projects" className="relative">
      <div className="px-5 pb-16 pt-32 md:px-10 md:pt-48">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mono mb-6 text-xs uppercase tracking-widest text-neutral-500"
            >
              (02) — {t.projects?.title}
            </motion.p>
            <h2 className="display text-[clamp(2.8rem,9vw,8rem)] text-neutral-100">
              {t.nav?.work}
              <span className="serif-i grad-text"> ({featured.length})</span>
            </h2>
          </div>
          <p className="mono hidden pb-3 text-xs uppercase tracking-widest text-neutral-500 md:block">↓ scroll</p>
        </div>
      </div>

      {/* Stack: each scene is sticky, so the next one slides over the previous */}
      <div ref={stackRef} style={{ height: `${featured.length * 100}svh` }} className="relative">
        {featured.map((p, i) => (
          <Scene key={p.id} project={p} index={i} total={featured.length} progress={scrollYProgress} />
        ))}
      </div>

      <div className="flex justify-center px-5 py-24">
        <Magnetic>
          <Link href="/projects" className="grad-bg inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-semibold transition-transform hover:scale-[1.04]">
            {t.projects?.viewAll} →
          </Link>
        </Magnetic>
      </div>
    </section>
  )
}
