"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion"
import { useTranslations } from "@/contexts/LanguageContext"
import { scrollToId } from "@/components/smooth-scroll"

const ease = [0.22, 1, 0.36, 1] as const

/** Splits a string into letters that rise from behind a mask, one after another. */
function RiseText({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      {Array.from(text).map((c, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, ease, delay: delay + i * 0.045 }}
          className="inline-block"
        >
          {c === " " ? " " : c}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero() {
  const t = useTranslations()
  const ref = useRef<HTMLElement>(null)

  // Flashlight: a bright, in-focus copy of the photo is revealed only around the pointer.
  const mx = useMotionValue(50)
  const my = useMotionValue(45)
  const smx = useSpring(mx, { stiffness: 90, damping: 22 })
  const smy = useSpring(my, { stiffness: 90, damping: 22 })
  const mask = useMotionTemplate`radial-gradient(circle 240px at ${smx}% ${smy}%, #000 0%, transparent 100%)`

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 100)
    my.set(((e.clientY - r.top) / r.height) * 100)
  }

  return (
    <section ref={ref} id="hero" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-8 md:px-10">
      {/* Ambient color */}
      <motion.div aria-hidden style={{ opacity: fade }} className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 60, -30, 0], y: [0, -40, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] top-[18%] h-[46vmax] w-[46vmax] rounded-full bg-[#2f6bff]/25 blur-[110px]"
        />
        <motion.div
          animate={{ x: [0, -70, 40, 0], y: [0, 50, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[2%] top-[4%] h-[38vmax] w-[38vmax] rounded-full bg-[#7c3aed]/20 blur-[120px]"
        />
      </motion.div>

      {/* Photo */}
      <motion.div
        onPointerMove={onMove}
        style={{ x: "-50%", y: imgY, scale: imgScale, opacity: fade }}
        className="absolute left-1/2 top-[8%] h-[78%] w-[min(86vw,460px)] md:top-[6%] md:h-[84%]"
      >
        <motion.div
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.3, ease, delay: 0.05 }}
          className="relative h-full w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_16%,#000_84%,transparent)]"
        >
          <Image src="/profile.jpg" alt="Nicolas Vera" fill priority sizes="460px" className="object-cover brightness-[0.5] saturate-[1.15] contrast-110" />
          <motion.div style={{ WebkitMaskImage: mask, maskImage: mask }} className="absolute inset-0">
            <Image src="/profile.jpg" alt="" fill sizes="460px" aria-hidden className="object-cover brightness-[1.3] saturate-[1.35] contrast-110" />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40" />
        </motion.div>
      </motion.div>

      {/* Top meta */}
      <motion.div
        style={{ opacity: fade }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.9 }}
        className="mono absolute left-5 top-24 z-10 hidden text-xs uppercase leading-relaxed tracking-widest text-neutral-500 md:left-10 md:block"
      >
        <p>{t.hero?.role}</p>
        <p>{t.hero?.year}</p>
      </motion.div>

      <motion.p
        style={{ opacity: fade }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.9, ease }}
        className="mono absolute right-5 top-24 z-10 max-w-[16rem] text-right text-xs uppercase leading-relaxed tracking-widest text-neutral-500 md:right-10"
      >
        {t.hero?.kicker}
      </motion.p>

      {/* Headline */}
      <motion.div style={{ y: nameY }} className="relative z-10">
        <h1
          aria-label={`${t.hero?.pre ?? ""} ${t.hero?.em ?? ""} ${t.hero?.post ?? ""}`}
          className="display text-balance text-[clamp(2.4rem,7.4vw,7rem)] text-neutral-100"
        >
          <span className="block">
            <RiseText text={t.hero?.pre ?? ""} delay={0.2} />
          </span>
          <span className="block">
            <motion.span
              initial={{ opacity: 0, filter: "blur(14px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ delay: 0.55, duration: 1, ease }}
              className="serif-i grad-text inline-block pr-4 text-[1.08em]"
            >
              {t.hero?.em}
            </motion.span>
            <RiseText text={t.hero?.post ?? ""} delay={0.5} />
          </span>
        </h1>

        <div className="mt-10 flex items-end justify-between border-t border-white/10 pt-4">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            onClick={() => scrollToId("about")}
            className="mono group flex items-center gap-3 text-xs uppercase tracking-widest text-neutral-400 transition-colors hover:text-white"
          >
            <span className="relative block h-9 w-px overflow-hidden bg-white/20">
              <motion.span
                animate={{ y: ["-100%", "100%"] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-x-0 h-full bg-white"
              />
            </span>
            {t.hero?.scroll}
          </motion.button>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mono text-xs uppercase tracking-widest text-neutral-600"
          >
            Nicolas Vera Nuñez
          </motion.p>
        </div>
      </motion.div>
    </section>
  )
}
