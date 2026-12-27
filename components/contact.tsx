"use client"

import { useState, type FormEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useTranslations } from "@/contexts/LanguageContext"

const EMAIL = "nicolas.vera.nunez.2004@gmail.com"

const field =
  "w-full border-b border-white/15 bg-transparent py-4 text-lg text-neutral-100 outline-none transition-colors placeholder:text-neutral-600 focus:border-[var(--accent)]"

export default function Contact() {
  const t = useTranslations()
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" })
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "rate">("idle")

  const mailto = () => {
    const body = `${form.message}\n\n${form.name} <${form.email}>`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t.contact?.subject ?? "")}&body=${encodeURIComponent(body)}`
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === "sending") return
    setStatus("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus("sent")
        setForm({ name: "", email: "", message: "", website: "" })
      } else if (res.status === 503) {
        // Email service not configured on this deployment: fall back to the user's mail client.
        setStatus("idle")
        mailto()
      } else if (res.status === 429) {
        setStatus("rate")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="contact" className="relative px-5 pb-24 pt-32 md:px-10 md:pt-48">
      <div className="mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mono mb-6 text-xs uppercase tracking-widest text-neutral-500"
        >
          (05) — {t.contact?.title}
        </motion.p>

        <h2 className="display text-balance text-[clamp(2.8rem,10vw,9.5rem)] text-neutral-100">
          <motion.span
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            {t.contact?.interested}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
            className="serif-i grad-text block"
          >
            {t.contact?.getInTouch}
          </motion.span>
        </h2>

        <div className="mt-20 grid gap-16 md:grid-cols-2">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative space-y-6"
          >
            <label className="block">
              <span className="sr-only">{t.contact?.name}</span>
              <input required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t.contact?.namePlaceholder} className={field} />
            </label>
            <label className="block">
              <span className="sr-only">{t.contact?.email}</span>
              <input required type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={t.contact?.emailPlaceholder} className={field} />
            </label>
            <label className="block">
              <span className="sr-only">{t.contact?.message}</span>
              <textarea required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={t.contact?.messagePlaceholder} className={`${field} resize-none`} />
            </label>
            {/* Honeypot: hidden from people, bots tend to fill it */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="submit"
                disabled={status === "sending"}
                className="grad-bg group mt-4 inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-semibold transition-transform hover:scale-[1.03] disabled:opacity-60"
              >
                {status === "sending" ? t.contact?.sending : t.contact?.send}
                <span className={status === "sending" ? "animate-pulse" : "transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"}>↗</span>
              </button>
              <AnimatePresence mode="wait">
                {(status === "sent" || status === "error" || status === "rate") && (
                  <motion.p
                    key={status}
                    role="status"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className={`mt-4 text-sm ${status === "sent" ? "text-[var(--accent-2)]" : "text-red-400"}`}
                  >
                    {status === "sent" ? t.contact?.sent : status === "rate" ? t.contact?.rateLimited : t.contact?.error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="flex flex-col justify-end gap-3 md:items-end"
          >
            <a href={`mailto:${EMAIL}`} className="serif-i break-all text-2xl text-neutral-300 underline decoration-white/20 underline-offset-8 transition-colors hover:text-[var(--accent-2)] md:text-right md:text-3xl">
              {EMAIL}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
