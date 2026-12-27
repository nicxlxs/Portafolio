"use client"

import { useState, type FormEvent } from "react"
import { motion } from "framer-motion"
import { useTranslations } from "@/contexts/LanguageContext"

const EMAIL = "nicolas.vera.nunez.2004@gmail.com"

const field =
  "w-full border-b border-white/15 bg-transparent py-4 text-lg text-neutral-100 outline-none transition-colors placeholder:text-neutral-600 focus:border-[var(--accent)]"

export default function Contact() {
  const t = useTranslations()
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const body = `${form.message}\n\n${form.name} <${form.email}>`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(t.contact?.subject ?? "")}&body=${encodeURIComponent(body)}`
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
            className="space-y-6"
          >
            <label className="block">
              <span className="sr-only">{t.contact?.name}</span>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t.contact?.namePlaceholder} className={field} />
            </label>
            <label className="block">
              <span className="sr-only">{t.contact?.email}</span>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={t.contact?.emailPlaceholder} className={field} />
            </label>
            <label className="block">
              <span className="sr-only">{t.contact?.message}</span>
              <textarea required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={t.contact?.messagePlaceholder} className={`${field} resize-none`} />
            </label>
            <button
              type="submit"
              className="grad-bg group mt-4 inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-semibold transition-transform hover:scale-[1.03]"
            >
              {t.contact?.send}
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
            </button>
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
