"use client"

import type React from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useState, useEffect } from "react"
import { GraduationCap, Code, Languages, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react"
import { useTranslations } from "@/contexts/LanguageContext"

interface Certificate {
  title: string
  institution?: string
  date: string
  image: string
  credential?: string
  code?: string
  verifyUrl?: string
}

export const certificationsData: Record<
  "blockchain" | "scrum" | "english" | "databases" | "excel" | "python" | "googleCloud",
  { icon: React.ReactNode; certificates: Certificate[] }
> = {
  blockchain: {
    icon: <Code className="w-6 h-6" />,
    certificates: [
      {
        title: "Blockchain Specialization",
        institution: "University at Buffalo",
        date: "February 2024",
        credential: "GAHX97Y6JFNX",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Certificado%20de%20especializacion%20Coursera%20GAHX97Y6JFNX-1-1lCiTqvqJbvqAByktKteZU5e9TttTC.png",
        verifyUrl: "https://coursera.org/verify/specialization/GAHX97Y6JFNX",
      },
      {
        title: "Blockchain Basics",
        institution: "University at Buffalo",
        date: "February 2024",
        credential: "QTR5BHYPX25C",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Certificado%201%20Coursera%20QTR5BHYPX25C-1-8SfjFYVluVNEtJZJGLH0ZXwiABFGFs.png",
        verifyUrl: "https://coursera.org/verify/QTR5BHYPX25C",
      },
      {
        title: "Smart Contracts",
        date: "February 2024",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Certificado%202%20Coursera%20Z94LU6CB2C83-1-qqyqleERSJy5gziC5FGxtBkVVRbfil.png",
        verifyUrl: "https://coursera.org/verify/Z94LU6CB2C83",
      },
      {
        title: "Decentralized Applications",
        date: "February 2024",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Certificado%203%20Coursera%20CDNH8UFC6Q49-1-NtyAorig2HW4gG8TBhF16Hv7m9bvaa.png",
        verifyUrl: "https://coursera.org/verify/CDNH8UFC6Q49",
      },
      {
        title: "Blockchain Platforms",
        date: "February 2024",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Certificado%204%20de%20Coursera%20BAN5W9UU72AS-1-N2OuUu1VqXVTUUjlYpD6fe2PNjWiB7.png",
        verifyUrl: "https://coursera.org/verify/BAN5W9UU72AS",
      },
    ],
  },
  scrum: {
    icon: <GraduationCap className="w-6 h-6" />,
    certificates: [
      {
        title: "Scrum Master Certification",
        institution: "LearnQuest",
        date: "February 2024",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Scrum%20Master%20Certification%20Coursera%20YZDJBPK98MK8-1-wzmKKfk403pE8evByKeGtvsIpyKJQf.png",
        verifyUrl: "https://coursera.org/verify/specialization/YZDJBPK98MK8",
      },
      {
        title: "Introduction to Scrum Master Training",
        date: "February 2024",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Certificado%201%20de%20Coursera%20MULGAYLW6NVM-1-yHD2OTR0zIskz47tVsF9FwtMo3RKQx.png",
        verifyUrl: "https://coursera.org/verify/MULGAYLW6NVM",
      },
      {
        title: "Scrum Methodologies",
        date: "February 2024",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Certificado%202%20de%20Coursera%20MULGAYLW6NVM-1-i9IMvkaf8Dh4uM9XUSh58WvOlcObpl.png",
        verifyUrl: "https://coursera.org/verify/4VXZ6E9JDXP8",
      },
      {
        title: "Scaling Agile and Team-of-Teams",
        date: "February 2024",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Certificado%203%20de%20Coursera%20XDPMP6RM3395-1-rZUPzfLDB2OikLPdcv0FMPc7iCNrRI.png",
        verifyUrl: "https://coursera.org/verify/XDPMP6RM3395",
      },
      {
        title: "Combining Scrum with Other Agile Methodologies",
        date: "February 2024",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Certificado%204%20de%20Coursera%20RY7RU2WEHV4H-1-CStM0vUsFGaMx40bskLVg7ZTO7ELlZ.png",
        verifyUrl: "https://coursera.org/verify/RY7RU2WEHV4H",
      },
    ],
  },
  english: {
    icon: <Languages className="w-6 h-6" />,
    certificates: [
      {
        title: "Advanced Phase",
        institution: "Británico",
        date: "June 2022",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CERTIFICADO%20AD%20VERA%20NU%C3%91EZ,NICOLAS%20ALEJANDRO-1-nFbmOO7oGZWz0SmJwAEOmdEB4f828H.png",
        code: "B257-0000000764",
      },
      {
        title: "Intermediate Phase",
        institution: "Británico",
        date: "April 2021",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CERTIFICADO%20INT%20VERA%20NU%C3%91EZ,NICOLAS%20ALEJANDRO-1-46oUVo4fATpLrBSRyMbmvC6vHB1QDX.png",
        code: "B257-0000000765",
      },
      {
        title: "Basic Phase",
        institution: "Británico",
        date: "October 2018",
        image:
          "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CERTIFICADO%20BAS%20VERA%20NU%C3%91EZ,NICOLAS%20ALEJANDRO-1-sqITitlnFYykxBjjvoEngEcIMT8Bfm.png",
        code: "B257-0000000766",
      },
    ],
  },
  databases: {
    icon: <Code className="w-6 h-6" />,
    certificates: [
      {
        title: "Databases for Data Scientists",
        institution: "University of Colorado Boulder",
        date: "February 2026",
        credential: "RMKO0LCLMUGT",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_sql/Coursera%20RMKO0LCLMUGT.png",
        verifyUrl: "https://coursera.org/verify/specialization/RMKO0LCLMUGT",
      },
      {
        title: "The Structured Query Language (SQL)",
        institution: "University of Colorado Boulder",
        date: "January 2026",
        credential: "VTVNU2J64MK8",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_sql/Coursera%20VTVNU2J64MK8.png",
        verifyUrl: "https://coursera.org/verify/VTVNU2J64MK8",
      },
      {
        title: "Advanced Topics and Future Trends in Database Technologies",
        institution: "University of Colorado Boulder",
        date: "February 2026",
        credential: "N0D1CG8IFIWJ",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_sql/Coursera%20N0D1CG8IFIWJ.png",
        verifyUrl: "https://coursera.org/verify/N0D1CG8IFIWJ",
      },
      {
        title: "Relational Database Design",
        institution: "University of Colorado Boulder",
        date: "January 2026",
        credential: "OGA4S2HPKH51",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_sql/Coursera%20OGA4S2HPKH51.png",
        verifyUrl: "https://coursera.org/verify/OGA4S2HPKH51",
      },
    ],
  },
  excel: {
    icon: <Code className="w-6 h-6" />,
    certificates: [
      {
        title: "Microsoft Excel Skills for Data Analytics and Visualization",
        institution: "Coursera",
        date: "2026",
        credential: "65I94ADV4LMI",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_excel/Coursera%2065I94ADV4LMI.jpg",
        verifyUrl: "https://coursera.org/verify/65I94ADV4LMI",
      },
      {
        title: "Data Processing with Excel",
        institution: "Coursera",
        date: "2026",
        credential: "ICER9JF4GY83",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_excel/Coursera%20ICER9JF4GY83.jpg",
        verifyUrl: "https://coursera.org/verify/ICER9JF4GY83",
      },
    ],
  },
  python: {
    icon: <Code className="w-6 h-6" />,
    certificates: [
      {
        title: "Python for Everybody",
        institution: "Coursera",
        date: "2026",
        credential: "5TZ10Q22UC8Q",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_python/Coursera%205TZ10Q22UC8Q.jpg",
        verifyUrl: "https://coursera.org/verify/5TZ10Q22UC8Q",
      },
      {
        title: "Python Data Structures",
        institution: "Coursera",
        date: "2026",
        credential: "GUB85UFKD8EK",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_python/Coursera%20GUB85UFKD8EK.jpg",
        verifyUrl: "https://coursera.org/verify/GUB85UFKD8EK",
      },
      {
        title: "Using Python to Access Web Data",
        institution: "Coursera",
        date: "2026",
        credential: "O19MFW7MUIFY",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_python/Coursera%20O19MFW7MUIFY.jpg",
        verifyUrl: "https://coursera.org/verify/O19MFW7MUIFY",
      },
      {
        title: "Using Databases with Python",
        institution: "Coursera",
        date: "2026",
        credential: "W3LXBNP92GE9",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_python/Coursera%20W3LXBNP92GE9.jpg",
        verifyUrl: "https://coursera.org/verify/W3LXBNP92GE9",
      },
      {
        title: "Capstone Project - Building a Data Dashboard",
        institution: "Coursera",
        date: "2026",
        credential: "X1YRDUPDMEVM",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_python/Coursera%20X1YRDUPDMEVM.jpg",
        verifyUrl: "https://coursera.org/verify/X1YRDUPDMEVM",
      },
      {
        title: "Python Programming Specialization",
        institution: "Coursera",
        date: "2026",
        credential: "X8JWMPLMNAWA",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_python/Coursera%20X8JWMPLMNAWA.jpg",
        verifyUrl: "https://coursera.org/verify/X8JWMPLMNAWA",
      },
    ],
  },
  googleCloud: {
    icon: <Code className="w-6 h-6" />,
    certificates: [
      {
        title: "Google Cloud Architecture Essentials",
        institution: "Coursera",
        date: "2026",
        credential: "2K7STSPW9NG9",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_google_cloud/Coursera%202K7STSPW9NG9.jpg",
        verifyUrl: "https://coursera.org/verify/2K7STSPW9NG9",
      },
      {
        title: "Preparing for Google Cloud Associate Cloud Engineer Exam",
        institution: "Coursera",
        date: "2026",
        credential: "8EFR72W76FY7",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_google_cloud/Coursera%208EFR72W76FY7.jpg",
        verifyUrl: "https://coursera.org/verify/8EFR72W76FY7",
      },
      {
        title: "Google Cloud Data Engineer Professional",
        institution: "Coursera",
        date: "2026",
        credential: "8UCMQB3GRK88",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_google_cloud/Coursera%208UCMQB3GRK88.jpg",
        verifyUrl: "https://coursera.org/verify/8UCMQB3GRK88",
      },
      {
        title: "Google Cloud Infrastructure Core Services",
        institution: "Coursera",
        date: "2026",
        credential: "HU2CYAJLQ3ZJ",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_google_cloud/Coursera%20HU2CYAJLQ3ZJ.jpg",
        verifyUrl: "https://coursera.org/verify/HU2CYAJLQ3ZJ",
      },
      {
        title: "Google Cloud Security and Compliance",
        institution: "Coursera",
        date: "2026",
        credential: "L18DNTNPWUR0",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_google_cloud/Coursera%20L18DNTNPWUR0.jpg",
        verifyUrl: "https://coursera.org/verify/L18DNTNPWUR0",
      },
      {
        title: "Google Cloud Professional Data Engineer",
        institution: "Coursera",
        date: "2026",
        credential: "Q9OZSETLWIX0",
        image:
          "https://z6toxlgp9dnnpx80.public.blob.vercel-storage.com/certifications/coursera_google_cloud/Coursera%20Q9OZSETLWIX0.jpg",
        verifyUrl: "https://coursera.org/verify/Q9OZSETLWIX0",
      },
    ],
  },
}

export default function Certifications() {
  const t = useTranslations()
  const formatDate = (date: string) =>
    date.replace(/^[A-Za-z]+/, (month) => t.certifications?.months?.[month] ?? month)
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof certificationsData>("blockchain")
  const [selectedCert, setSelectedCert] = useState<number>(0)
  const [direction, setDirection] = useState<number>(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setSelectedCert((prev) => (prev + 1) % certificationsData[selectedCategory].certificates.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [selectedCategory])

  const handlePrevious = () => {
    setDirection(-1)
    setSelectedCert((prev) => (prev === 0 ? certificationsData[selectedCategory].certificates.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setDirection(1)
    setSelectedCert((prev) => (prev + 1) % certificationsData[selectedCategory].certificates.length)
  }

  const currentCert = certificationsData[selectedCategory].certificates[selectedCert]

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  }

  const cert = currentCert
  const total = certificationsData[selectedCategory].certificates.length

  return (
    <section id="certifications" className="relative px-5 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mono mb-6 text-xs uppercase tracking-widest text-neutral-500"
        >
          (04) — {t.certifications?.title}
        </motion.p>
        <div className="mb-14 grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="display text-[clamp(2.6rem,7.5vw,6.5rem)] text-neutral-100">
            {t.certifications?.title}
          </h2>
          <p className="max-w-md text-neutral-500 md:justify-self-end">{t.certifications?.subtitle}</p>
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {Object.keys(certificationsData).map((key) => (
            <button
              key={key}
              onClick={() => {
                setSelectedCategory(key as keyof typeof certificationsData)
                setSelectedCert(0)
              }}
              className={`relative rounded-full border px-5 py-2.5 text-sm transition-colors duration-300 ${
                selectedCategory === key
                  ? "border-transparent font-semibold text-black"
                  : "border-white/15 text-neutral-400 hover:border-[var(--accent)] hover:text-white"
              }`}
            >
              {selectedCategory === key && (
                <motion.span layoutId="cert-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-full bg-[image:var(--grad)]" />
              )}
              <span className="relative">{t.certifications?.categories?.[key]?.title ?? key}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
          <div className="group relative aspect-[4/3] overflow-hidden rounded-md border border-white/10 bg-[#0b0b0b]">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={`${selectedCategory}-${selectedCert}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ x: { type: "spring", stiffness: 300, damping: 32 }, opacity: { duration: 0.25 } }}
                className="absolute inset-0"
              >
                <Image
                  src={cert.image || "/placeholder.svg"}
                  alt={cert.title}
                  fill
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>

            <button
              onClick={handlePrevious}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-3 text-white backdrop-blur-md transition-colors hover:bg-[var(--accent)] hover:text-black"
              aria-label={t.certifications?.previousCert}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-3 text-white backdrop-blur-md transition-colors hover:bg-[var(--accent)] hover:text-black"
              aria-label={t.certifications?.nextCert}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col justify-between gap-8">
            <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedCategory}-${selectedCert}`}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mono mb-4 text-xs uppercase tracking-widest text-neutral-600">
                {String(selectedCert + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </p>
              <h3 className="serif-i text-3xl leading-tight md:text-4xl grad-text">{cert.title}</h3>
              <div className="mono mt-6 space-y-2 text-xs uppercase tracking-wider text-neutral-500">
                {cert.institution && <div>{cert.institution}</div>}
                <div>{formatDate(cert.date)}</div>
                {(cert.credential || cert.code) && (
                  <div className="break-all normal-case tracking-normal text-neutral-600">
                    {t.certifications?.credential}: {cert.credential ?? cert.code}
                  </div>
                )}
              </div>
            </motion.div>
            </AnimatePresence>
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-neutral-200 transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {t.certifications?.verify} <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
