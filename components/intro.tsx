"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { animate, AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion"
import Image from "next/image"
import Hero from "@/components/hero"

const IntroContext = createContext(true)

/** Plays a short counter + curtain the first time the site opens in a tab, then lets the hero start. */
export function IntroProvider({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(false)
  const [ready, setReady] = useState(false)
  const count = useMotionValue(0)
  const label = useTransform(count, (v) => String(Math.round(v)).padStart(3, "0"))
  const progress = useTransform(count, [0, 100], [0, 1])

  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem("intro") === "1"
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true)
      return
    }
    setShow(true)
    window.__lenis?.stop()
    const controls = animate(count, 100, {
      duration: 1.1,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        try {
          sessionStorage.setItem("intro", "1")
        } catch {}
        setReady(true)
        setShow(false)
        window.__lenis?.start()
      },
    })
    return () => controls.stop()
  }, [count])

  return (
    <IntroContext.Provider value={ready}>
      {children}
      <AnimatePresence>
        {show && (
          <motion.div
            key="intro"
            exit={{ y: "-100%" }}
            transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#050505] p-5 md:p-10"
          >
            <p className="mono text-xs uppercase tracking-widest text-neutral-500">Nicolas Vera — Portfolio</p>
            <div className="flex items-end justify-between">
              <motion.span className="display text-[clamp(5rem,20vw,16rem)] text-neutral-100">{label}</motion.span>
              <motion.span exit={{ opacity: 0 }} className="serif-i grad-text pb-6 text-3xl md:text-5xl">
                loading
              </motion.span>
            </div>
            <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-[image:var(--grad)]" />
          </motion.div>
        )}
      </AnimatePresence>
    </IntroContext.Provider>
  )
}

/** Mounts the hero only once the intro is done so its entrance animation is seen. */
export function HeroGate() {
  const ready = useContext(IntroContext)
  if (ready) return <Hero />
  return (
    <section className="relative min-h-[100svh]" aria-hidden>
      {/* Same props as the hero photo, so Next emits the preload link now and the browser reuses the file later */}
      <div className="invisible absolute h-px w-px overflow-hidden">
        <Image src="/profile.jpg" alt="" fill priority sizes="460px" />
      </div>
    </section>
  )
}
