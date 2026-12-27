"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useLanguage, useTranslations } from "@/contexts/LanguageContext"

interface Activity {
  kind: "push" | "pr"
  repo: string
  text: string
  at: string
}

function ago(iso: string, lang: "es" | "en") {
  const diff = Math.max(0, Date.now() - new Date(iso).getTime())
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" })
  const mins = Math.round(diff / 60000)
  if (mins < 60) return rtf.format(-Math.max(1, mins), "minute")
  const hours = Math.round(mins / 60)
  if (hours < 48) return rtf.format(-hours, "hour")
  return rtf.format(-Math.round(hours / 24), "day")
}

/** "Now working on…" built from the latest public GitHub activity. Renders nothing if unavailable. */
export default function NowCard() {
  const t = useTranslations()
  const { language } = useLanguage()
  const [activity, setActivity] = useState<Activity | null>(null)

  useEffect(() => {
    const ctrl = new AbortController()
    fetch("/api/now", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setActivity(d?.activity ?? null))
      .catch(() => {})
    return () => ctrl.abort()
  }, [])

  if (!activity) return null
  const [owner, repo] = activity.repo.split("/")

  return (
    <motion.a
      href={`https://github.com/${activity.repo}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group mt-12 flex max-w-2xl flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-500 hover:border-[var(--accent)]/60"
    >
      <span className="mono flex items-center gap-2 text-[11px] uppercase tracking-widest text-neutral-400">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-2)] opacity-70" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-2)]" />
        </span>
        {t.now?.title}
      </span>
      <span className="text-[15px] leading-snug text-neutral-100">{activity.text}</span>
      <span className="mono text-xs text-neutral-500">
        {owner === "nicxlxs" ? repo : activity.repo} · {activity.kind === "pr" ? t.now?.pr : t.now?.push} · {ago(activity.at, language)}
        <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">↗</span>
      </span>
    </motion.a>
  )
}
