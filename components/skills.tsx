"use client"

import { motion } from "framer-motion"
import { useTranslations } from "@/contexts/LanguageContext"

const icon = (slug: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${slug}/${slug}-${variant}.svg`

const skillCategories = {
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
  const items = [...ALL, ...ALL]
  return (
    <div className="marquee overflow-hidden border-y border-white/10 py-5" aria-hidden>
      <div className="marquee-track flex gap-10" style={reverse ? { animationDirection: "reverse" } : undefined}>
        {items.map((s, i) => (
          <span
            key={i}
            className={`display flex items-center gap-10 whitespace-nowrap text-[clamp(2.4rem,6vw,5.5rem)] ${
              i % 2 ? "serif-i text-neutral-500" : "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.35)]"
            }`}
          >
            {s.name}
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </span>
        ))}
      </div>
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
                {skills.map((s) => (
                  <li key={s.name}>
                    <motion.span
                      whileHover={{ y: -4, rotate: ci % 2 ? 2 : -2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 18 }}
                      className="group inline-flex cursor-default items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.02] py-2 pl-2.5 pr-5 text-sm text-neutral-300 transition-colors hover:bg-white hover:text-black"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={s.icon}
                        alt=""
                        width={22}
                        height={22}
                        loading="lazy"
                        className="h-[22px] w-[22px] object-contain brightness-0 invert transition-[filter] group-hover:invert-0"
                      />
                      {s.name}
                    </motion.span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
