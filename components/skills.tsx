"use client"

import { motion } from "framer-motion"
import { useTranslations } from "@/contexts/LanguageContext"
import VelocityMarquee from "@/components/velocity-marquee"

const icon = (slug: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${slug}/${slug}-${variant}.svg`

export const skillCategories = {
  Frontend: [
    { name: "HTML", icon: icon("html5") },
    { name: "CSS", icon: icon("css3") },
    { name: "JavaScript", icon: icon("javascript") },
    { name: "React", icon: icon("react") },
    { name: "Next.js", icon: icon("nextjs") },
    { name: "TypeScript", icon: icon("typescript") },
    { name: "Angular", icon: icon("angular") },
    { name: "Tailwind CSS", icon: icon("tailwindcss") },
  ],
  Backend: [
    { name: "Node.js", icon: icon("nodejs") },
    { name: "Express", icon: icon("express") },
    { name: "Spring Boot", icon: icon("spring") },
    { name: "Java", icon: icon("java") },
    { name: "Python", icon: icon("python") },
    { name: "C++", icon: icon("cplusplus") },
    { name: "MySQL", icon: icon("mysql") },
    { name: "PostgreSQL", icon: icon("postgresql") },
  ],
  Tools: [
    { name: "Git", icon: icon("git") },
    { name: "Docker", icon: icon("docker") },
    { name: "Postman", icon: icon("postman") },
    { name: "VS Code", icon: icon("vscode") },
    { name: "GitHub", icon: icon("github") },
    { name: "Vercel", icon: icon("vercel") },
  ],
}

const ALL = Object.values(skillCategories).flat()

function Marquee({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="border-y border-white/10 py-5">
      <VelocityMarquee base={reverse ? -0.9 : 0.9}>
        {ALL.map((s, i) => (
          <span
            key={i}
            className={`display flex items-center gap-10 pr-10 text-[clamp(2.4rem,6vw,5.5rem)] ${
              i % 2 ? "serif-i grad-text" : "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.4)]"
            }`}
          >
            {s.name}
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
          </span>
        ))}
      </VelocityMarquee>
    </div>
  )
}

export default function Skills() {
  const t = useTranslations()
  const entries = Object.entries(skillCategories) as [keyof typeof skillCategories, { name: string; icon: string }[]][]

  return (
    <section id="skills" className="relative py-32 md:py-48">
      <div className="px-5 md:px-10">
        <div className="mx-auto max-w-7xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mono mb-6 text-xs uppercase tracking-widest text-neutral-500"
          >
            (03) — {t.skills?.title}
          </motion.p>
        </div>
      </div>

      <div className="mb-20 space-y-3">
        <Marquee />
        <Marquee reverse />
      </div>

      <div className="px-5 md:px-10">
        <div className="mx-auto max-w-7xl">
          {entries.map(([cat, skills], ci) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: ci * 0.05 }}
              className="grid gap-6 border-t border-white/10 py-8 md:grid-cols-[1fr_3fr]"
            >
              <h3 className="serif-i text-4xl text-neutral-300 md:text-5xl">{t.skills?.categories?.[cat] ?? cat}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {skills.map((s, si) => (
                  <motion.li
                    key={s.name}
                    initial={{ opacity: 0, y: 18, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 + si * 0.045 }}
                  >
                    <motion.span
                      whileHover={{ y: -4, rotate: ci % 2 ? 2 : -2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 18 }}
                      className="group inline-flex cursor-default items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.02] py-2 pl-2.5 pr-5 text-sm text-neutral-300 transition-colors hover:border-transparent hover:bg-[var(--accent)] hover:text-black"
                    >
                      <span className="flex h-[26px] w-[26px] items-center justify-center rounded-md bg-white p-[3px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.icon} alt="" width={20} height={20} loading="lazy" className="h-full w-full object-contain" />
                      </span>
                      {s.name}
                    </motion.span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
