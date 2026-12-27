"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion"
import { useLanguage, useTranslations } from "@/contexts/LanguageContext"
import { projectsData } from "@/lib/projects-data"

export default function Projects() {
  const t = useTranslations()
  const { language } = useLanguage()
  const [active, setActive] = useState<number | null>(null)

  // Preview image trails the pointer with a spring.
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 160, damping: 20, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 160, damping: 20, mass: 0.5 })

  const featured = projectsData.filter((p) => p.featured).slice(0, 4)
  const current = featured.find((p) => p.id === active)

  return (
    <section
      id="projects"
      className="relative px-5 py-32 md:px-10 md:py-48"
      onPointerMove={(e) => {
        x.set(e.clientX)
        y.set(e.clientY)
      }}
      onPointerLeave={() => setActive(null)}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-end justify-between gap-6">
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
              <span className="serif-i text-neutral-500"> ({featured.length})</span>
            </h2>
          </div>
          <Link
            href="/projects"
            className="mono hidden shrink-0 rounded-full border border-white/15 px-6 py-3 text-xs uppercase tracking-widest text-neutral-300 transition-colors hover:bg-white hover:text-black md:block"
          >
            {t.projects?.viewAll} →
          </Link>
        </div>

        <ul className="border-t border-white/10">
          {featured.map((p, i) => (
            <motion.li
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              onPointerEnter={() => setActive(p.id)}
              className={`group relative border-b border-white/10 transition-opacity duration-500 ${
                active !== null && active !== p.id ? "opacity-30" : "opacity-100"
              }`}
            >
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="grid grid-cols-[2rem_1fr_auto] items-center gap-4 py-7 md:grid-cols-[4rem_1.4fr_1fr_auto] md:py-10"
              >
                <span className="mono text-xs text-neutral-600">0{i + 1}</span>
                <span className="display text-[clamp(1.9rem,5.5vw,4.6rem)] text-neutral-200 transition-transform duration-500 ease-out group-hover:translate-x-3 group-hover:text-white">
                  {p.title}
                </span>
                <span className="mono hidden text-xs uppercase leading-relaxed tracking-wider text-neutral-500 md:block">
                  {p.tags.join(" / ")}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-neutral-400 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
                  ↗
                </span>
              </a>

              {/* Touch devices: no hover, so describe each project inline */}
              <p className="-mt-3 pb-6 pl-12 pr-4 text-sm leading-relaxed text-neutral-500 md:hidden">{p.description[language]}</p>
            </motion.li>
          ))}
        </ul>

        <Link
          href="/projects"
          className="mono mt-10 block rounded-full border border-white/15 px-6 py-4 text-center text-xs uppercase tracking-widest text-neutral-300 transition-colors hover:bg-white hover:text-black md:hidden"
        >
          {t.projects?.viewAll} →
        </Link>
      </div>

      {/* Floating preview (desktop pointer only) */}
      <AnimatePresence>
        {current && (
          <motion.div
            key="preview"
            style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed left-0 top-0 z-40 hidden h-56 w-80 overflow-hidden rounded-md border border-white/20 shadow-2xl shadow-black [@media(hover:hover)]:block"
          >
            <AnimatePresence mode="popLayout">
              <motion.div
                key={current.id}
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{ clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image src={current.image} alt={current.title} fill sizes="320px" className="object-cover grayscale contrast-110" />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
