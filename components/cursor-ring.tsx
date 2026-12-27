"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

const INTERACTIVE = "a, button, input, textarea, label, [role='button']"

/** Ring that follows the pointer and swells over anything clickable. Fine pointers only. */
export default function CursorRing() {
  const [enabled, setEnabled] = useState(false)
  const [hover, setHover] = useState(false)
  const [down, setDown] = useState(false)
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 450, damping: 36, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 450, damping: 36, mass: 0.35 })

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      setHover(!!(e.target as Element | null)?.closest?.(INTERACTIVE))
    }
    const leave = () => setVisible(false)
    const dn = () => setDown(true)
    const up = () => setDown(false)
    window.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("pointerdown", dn)
    window.addEventListener("pointerup", up)
    document.documentElement.addEventListener("pointerleave", leave)
    return () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerdown", dn)
      window.removeEventListener("pointerup", up)
      document.documentElement.removeEventListener("pointerleave", leave)
    }
  }, [x, y])

  if (!enabled) return null
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ scale: down ? 0.7 : hover ? 2.1 : 1, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="pointer-events-none fixed left-0 top-0 z-[95] h-8 w-8 rounded-full border border-[var(--accent-2)] mix-blend-difference"
    />
  )
}
