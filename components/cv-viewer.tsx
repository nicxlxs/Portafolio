"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { Download, Eye } from "lucide-react"
import { useTranslations } from "@/contexts/LanguageContext"
import Magnetic from "@/components/magnetic"

const CV_ID = "1WA1UTFFi9V20dx9rWXzn8hmZeuvtGO8G"
export const CV_VIEW_URL = `https://drive.google.com/file/d/${CV_ID}/view?usp=sharing`
export const CV_PREVIEW_URL = `https://drive.google.com/file/d/${CV_ID}/preview`
export const CV_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${CV_ID}`

/** "Ver CV" opens the PDF inside the page; "Descargar CV" saves it. */
export default function CvViewer() {
  const t = useTranslations()
  const [open, setOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    setLoaded(false)
    window.__lenis?.stop()
    document.body.style.overflow = "hidden"
    const raf = requestAnimationFrame(() => closeRef.current?.focus())
    const trigger = triggerRef.current
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("keydown", onKey)
      window.__lenis?.start()
      document.body.style.overflow = ""
      trigger?.focus()
    }
  }, [open])

  return (
    <>
      <Magnetic>
        <button
          ref={triggerRef}
          onClick={() => setOpen(true)}
          className="grad-bg group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
        >
          <Eye className="h-4 w-4" />
          {t.aboutMe?.viewCV}
        </button>
      </Magnetic>
      <a
        href={CV_DOWNLOAD_URL}
        className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-neutral-200 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-2)]"
      >
        <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
        {t.aboutMe?.downloadCV}
      </a>

      {/* Portal: the section is inside a stacking context, so a fixed overlay there would sit below the header */}
      {mounted && createPortal(
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t.aboutMe?.viewCV}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md md:p-8"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0b]"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                <span className="mono truncate text-xs uppercase tracking-widest text-neutral-400">{t.aboutMe?.cvFileName}.pdf</span>
                <div className="flex items-center gap-2">
                  <a href={CV_VIEW_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-xs text-neutral-300 transition-colors hover:border-[var(--accent)] hover:text-white">
                    {t.aboutMe?.openNewTab} ↗
                  </a>
                  <button ref={closeRef} onClick={() => setOpen(false)} className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-transform hover:scale-105">
                    {t.nav?.close}
                  </button>
                </div>
              </div>
              <div className="relative flex-1 bg-neutral-900">
                {!loaded && <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-500">{t.aboutMe?.loadingCV}</div>}
                <iframe
                  src={CV_PREVIEW_URL}
                  title={t.aboutMe?.viewCV}
                  onLoad={() => setLoaded(true)}
                  className={`h-full w-full transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
                  allow="fullscreen"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
        document.body,
      )}
    </>
  )
}
