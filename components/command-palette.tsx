"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Command } from "cmdk"
import { AnimatePresence, motion } from "framer-motion"
import { usePathname, useRouter } from "next/navigation"
import { useLanguage, useTranslations } from "@/contexts/LanguageContext"
import { projectsData } from "@/lib/projects-data"
import { scrollToId } from "@/components/smooth-scroll"
import { CV_VIEW_URL } from "@/components/cv-viewer"
import { SOCIALS } from "@/lib/site"

export const OPEN_PALETTE_EVENT = "open-command-palette"
const EMAIL = "nicolas.vera.nunez.2004@gmail.com"

const SECTIONS = [
  { id: "about", key: "about" },
  { id: "projects", key: "work" },
  { id: "skills", key: "skills" },
  { id: "certifications", key: "certs" },
  { id: "contact", key: "contact" },
] as const

const item =
  "flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-3 text-sm text-neutral-300 transition-colors data-[selected=true]:bg-white/10 data-[selected=true]:text-white"

function Group({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <Command.Group
      heading={heading}
      className="px-1 pb-2 [&_[cmdk-group-heading]]:mono [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-neutral-500"
    >
      {children}
    </Command.Group>
  )
}

/** Ctrl/Cmd+K launcher: jump to sections or projects, switch language, open CV and links. */
export default function CommandPalette() {
  const t = useTranslations()
  const { language, setLanguage } = useLanguage()
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const returnFocus = useRef<HTMLElement | null>(null)

  const show = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null
    setOpen(true)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((v) => {
          if (!v) returnFocus.current = document.activeElement as HTMLElement | null
          return !v
        })
      }
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener(OPEN_PALETTE_EVENT, show)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(OPEN_PALETTE_EVENT, show)
    }
  }, [show])

  useEffect(() => {
    if (!open) return
    window.__lenis?.stop()
    document.body.style.overflow = "hidden"
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onEsc)
    const back = returnFocus.current
    return () => {
      window.removeEventListener("keydown", onEsc)
      window.__lenis?.start()
      document.body.style.overflow = ""
      setCopied(false)
      back?.focus?.()
    }
  }, [open])

  const run = (fn: () => void) => {
    setOpen(false)
    // wait for the overlay to leave before scrolling/navigating
    setTimeout(fn, 250)
  }

  const goSection = (id: string) => run(() => (pathname === "/" ? scrollToId(id) : router.push(`/#${id}`)))
  const external = (url: string) => run(() => window.open(url, "_blank", "noopener,noreferrer"))

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setOpen(false), 900)
    } catch {
      run(() => (window.location.href = `mailto:${EMAIL}`))
    }
  }

  const p = t.palette

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[85] flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0c] shadow-[0_40px_120px_-20px_rgba(47,107,255,0.35)]"
          >
            <Command label={p?.placeholder} loop>
              <div className="flex items-center gap-3 border-b border-white/10 px-4">
                <span aria-hidden className="mono text-xs text-[var(--accent-2)]">
                  ⌘
                </span>
                <Command.Input autoFocus placeholder={p?.placeholder} className="h-14 w-full bg-transparent text-base text-neutral-100 outline-none focus-visible:outline-none placeholder:text-neutral-500" />
                <kbd className="mono rounded border border-white/15 px-1.5 py-0.5 text-[10px] text-neutral-500">esc</kbd>
              </div>

              <Command.List className="max-h-[52vh] overflow-y-auto p-2">
                <Command.Empty className="px-4 py-10 text-center text-sm text-neutral-500">{p?.empty}</Command.Empty>

                <Group heading={p?.sections}>
                  {SECTIONS.map((s) => (
                    <Command.Item key={s.id} value={`section ${t.nav?.[s.key]}`} onSelect={() => goSection(s.id)} className={item}>
                      {t.nav?.[s.key]}
                      <span className="text-neutral-600">↵</span>
                    </Command.Item>
                  ))}
                </Group>

                <Group heading={p?.projects}>
                  {projectsData.map((proj) => (
                    <Command.Item key={proj.slug} value={`project ${proj.title} ${proj.tags.join(" ")}`} onSelect={() => run(() => router.push(`/projects/${proj.slug}`))} className={item}>
                      <span className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full" style={{ background: proj.color ?? "var(--accent)" }} />
                        {proj.title}
                      </span>
                      <span className="mono hidden text-[10px] uppercase tracking-wider text-neutral-600 sm:block">{proj.tags.slice(0, 2).join(" · ")}</span>
                    </Command.Item>
                  ))}
                </Group>

                <Group heading={p?.actions}>
                  <Command.Item value="language idioma" onSelect={() => { setLanguage(language === "es" ? "en" : "es"); setOpen(false) }} className={item}>
                    {p?.language}
                    <span className="mono text-xs text-neutral-500">{language === "es" ? "EN" : "ES"}</span>
                  </Command.Item>
                  <Command.Item value="cv curriculum resume" onSelect={() => external(CV_VIEW_URL)} className={item}>
                    {t.aboutMe?.viewCV} <span className="text-neutral-600">↗</span>
                  </Command.Item>
                  <Command.Item value="email correo copy copiar" onSelect={copyEmail} className={item}>
                    {copied ? p?.copied : p?.copyEmail}
                    <span className="mono hidden text-xs text-neutral-600 sm:block">{EMAIL}</span>
                  </Command.Item>
                  {SOCIALS.map((url) => (
                    <Command.Item key={url} value={`social ${new URL(url).hostname}`} onSelect={() => external(url)} className={item}>
                      {new URL(url).hostname.replace("www.", "").split(".")[0].replace(/^./, (c) => c.toUpperCase())}
                      <span className="text-neutral-600">↗</span>
                    </Command.Item>
                  ))}
                </Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
