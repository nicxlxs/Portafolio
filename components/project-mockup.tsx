"use client"

import Image from "next/image"
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion"
import type { Project } from "@/lib/projects-data"

const host = (url: string) => {
  try {
    return new URL(url).host
  } catch {
    return url
  }
}

/** Browser-window mockup that tilts in 3D toward the pointer. */
export default function ProjectMockup({ project, color, priority = false }: { project: Project; color: string; priority?: boolean }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 })
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 })
  const glowX = useMotionValue(50)
  const glowY = useMotionValue(30)
  const glow = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, ${color}33, transparent 60%)`

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 14)
    rx.set((0.5 - py) * 10)
    glowX.set(px * 100)
    glowY.set(py * 100)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div onPointerMove={move} onPointerLeave={leave} className="relative w-full [perspective:1400px]">
      <motion.a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} — ${host(project.link)}`}
        style={{ rotateX: rx, rotateY: ry, boxShadow: `0 40px 120px -30px ${color}66, 0 0 0 1px ${color}22` }}
        className="relative block overflow-hidden rounded-xl bg-[#0c0c0c] [transform-style:preserve-3d]"
      >
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#111] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="mono ml-3 truncate rounded-md bg-white/5 px-3 py-1 text-[11px] text-neutral-400">{host(project.link)}</span>
        </div>
        <div className="relative aspect-[16/10]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-1000 ease-out hover:scale-[1.04]"
          />
          <motion.div style={{ background: glow }} className="pointer-events-none absolute inset-0 mix-blend-screen" />
        </div>
      </motion.a>
    </div>
  )
}
