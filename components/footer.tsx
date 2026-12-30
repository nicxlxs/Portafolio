"use client"

import { useTranslations } from "@/contexts/LanguageContext"

export default function Footer() {
  const t = useTranslations()

  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-6 md:px-10">
      <div className="mono flex flex-col justify-between gap-2 text-xs uppercase tracking-widest text-neutral-600 md:flex-row">
        <p>
          &copy; {new Date().getFullYear()} Nicolas Vera — {t.footer?.copyright}
        </p>
        <p>Next.js · Framer Motion</p>
      </div>
    </footer>
  )
}
