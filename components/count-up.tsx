"use client"

import { useEffect, useRef } from "react"
import { animate, useInView, useMotionValue, useTransform, motion } from "framer-motion"

/** Counts from 0 to `to` the first time it scrolls into view. */
export default function CountUp({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10%" })
  const value = useMotionValue(0)
  const text = useTransform(value, (v) => String(Math.round(v)).padStart(2, "0"))

  useEffect(() => {
    if (!inView) return
    const controls = animate(value, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [inView, to, value])

  return (
    <span ref={ref} className={className}>
      <motion.span>{text}</motion.span>
    </span>
  )
}
