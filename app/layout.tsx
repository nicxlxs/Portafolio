import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/contexts/LanguageContext"
import SmoothScroll from "@/components/smooth-scroll"
import CursorGlow from "@/components/cursor-glow"
import ScrollProgress from "@/components/scroll-progress"
import Header from "@/components/header"
import Footer from "@/components/footer"

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" })

export const metadata: Metadata = {
  title: "Nicolás Vera — Software Engineer",
  description: "Portafolio de Nicolás Vera: proyectos, habilidades y certificaciones de ingeniería de software.",
  icons: { icon: "/icon.svg" },
}

export const viewport: Viewport = {
  themeColor: "#050505",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`dark ${sans.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="grain bg-[#050505] text-neutral-100">
        <LanguageProvider>
          <SmoothScroll>
            <ScrollProgress />
            <CursorGlow />
            <Header />
            <main className="relative z-10">{children}</main>
            <Footer />
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  )
}
