"use client"

import { useEffect } from "react"
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion"

/** Soft white light that trails the pointer across the black page. Desktop only. */
export default function CursorGlow() {
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const sx = useSpring(x, { stiffness: 120, damping: 24, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 120, damping: 24, mass: 0.6 })
  const bg = useMotionTemplate`radial-gradient(520px circle at ${sx}px ${sy}px, rgba(255,255,255,0.07), transparent 65%)`

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [x, y])

  return <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[5]" style={{ background: bg }} />
}
