"use client"

import { useRef, type ReactNode } from "react"
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion"

/** Endless marquee whose speed (and direction) reacts to how fast the page is scrolled. */
export default function VelocityMarquee({ children, base = 1, className = "" }: { children: ReactNode; base?: number; className?: string }) {
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [-2000, 0, 2000], [-5, 0, 5], { clamp: false })
  const dir = useRef(1)
  const half = useRef<HTMLDivElement>(null)

  useAnimationFrame((_, delta) => {
    const w = half.current?.offsetWidth ?? 0
    if (!w) return
    const b = boost.get()
    if (b < -0.2) dir.current = -1
    else if (b > 0.2) dir.current = 1
    let next = x.get() - (base * dir.current + b) * (delta / 16)
    if (next <= -w) next += w
    if (next > 0) next -= w
    x.set(next)
  })

  return (
    <div className={`flex overflow-hidden whitespace-nowrap ${className}`} aria-hidden>
      <motion.div style={{ x }} className="flex shrink-0 will-change-transform">
        <div ref={half} className="flex shrink-0">{children}</div>
        <div className="flex shrink-0">{children}</div>
      </motion.div>
    </div>
  )
}
