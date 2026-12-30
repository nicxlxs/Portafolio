"use client"

import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useLanguage, useTranslations } from "@/contexts/LanguageContext"
import { scrollToId } from "@/components/smooth-scroll"
import Magnetic from "@/components/magnetic"
import { OPEN_PALETTE_EVENT } from "@/components/command-palette"

const LINKS = [
  { id: "about", key: "about" },
  { id: "projects", key: "work" },
  { id: "skills", key: "skills" },
  { id: "certifications", key: "certs" },
  { id: "contact", key: "contact" },
] as const

const SOCIAL = [
  { label: "GitHub", href: "https://github.com/nicxlxs" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nicolas-vera-618843459/" },
  { label: "Instagram", href: "https://www.instagram.com/_nixl.vx/" },
]

export default function Header() {
  const t = useTranslations()
  const { language, setLanguage } = useLanguage()
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [isMac, setIsMac] = useState(false)
  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), [])
  const dialogRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > 160 && y > prev)
  })

  useEffect(() => {
    window.__lenis?.[open ? "stop" : "start"]()
    document.body.style.overflow = open ? "hidden" : ""
    if (!open) return
    const trigger = triggerRef.current
    const focusable = () =>
      Array.from(dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href]") ?? []).filter((el) => !el.hasAttribute("disabled"))
    // wait a frame so the overlay is mounted, then focus its first control
    const raf = requestAnimationFrame(() => focusable()[0]?.focus())
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false)
      if (e.key !== "Tab") return
      const items = focusable()
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("keydown", onKey)
      trigger?.focus()
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    if (pathname !== "/") {
      router.push(`/#${id}`)
      return
    }
    // let the overlay close and Lenis restart before scrolling
    setTimeout(() => scrollToId(id), 350)
  }

  const pill =
    "rounded-full border border-white/15 bg-black/80 px-5 py-2.5 text-sm text-neutral-200 backdrop-blur-md transition-colors hover:bg-[var(--accent)] hover:text-black"

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: hidden && !open ? "-120%" : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 md:px-10"
      >
        <Link href="/" className="mono text-sm uppercase tracking-widest text-neutral-200 mix-blend-difference">
          N.V
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            aria-label={t.palette?.open}
            aria-keyshortcuts="Control+K Meta+K"
            className={`${pill} mono hidden items-center gap-2 md:flex`}
          >
            <span className="text-neutral-400">{t.palette?.search}</span>
            <kbd className="rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-neutral-400">{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <button
            onClick={() => setLanguage(language === "es" ? "en" : "es")}
            aria-label={`${language === "es" ? "EN" : "ES"} — ${t.header?.language}`}
            className={`${pill} mono uppercase`}
          >
            {language === "es" ? "EN" : "ES"}
          </button>
          <button ref={triggerRef} onClick={() => setOpen(true)} className={pill} aria-expanded={open} aria-haspopup="dialog">
            {t.nav?.menu}
          </button>
          <Magnetic strength={0.25}>
            <button onClick={() => go("contact")} className="grad-bg rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:scale-[1.04]">
              {t.nav?.contact}
            </button>
          </Magnetic>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={t.nav?.menu}
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#0a0a0a] px-5 py-5 md:px-10"
          >
            <div className="flex items-center justify-between">
              <span className="mono text-sm uppercase tracking-widest text-neutral-500">N.V — Menu</span>
              <button onClick={() => setOpen(false)} className={pill}>
                {t.nav?.close}
              </button>
            </div>

            <nav className="flex flex-col">
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.id}
                  onClick={() => go(l.id)}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1, transition: { delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  className="group flex items-baseline gap-4 border-b border-white/10 py-3 text-left md:py-4"
                >
                  <span className="mono w-8 text-xs text-neutral-600">0{i + 1}</span>
                  <span className="display text-[clamp(2.6rem,9vw,7rem)] text-neutral-300 transition-all duration-500 group-hover:translate-x-4 group-hover:text-[var(--accent-2)]">
                    {t.nav?.[l.key]}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-500">
              <span className="mono uppercase tracking-widest">{t.nav?.social}</span>
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  {s.label} ↗
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
