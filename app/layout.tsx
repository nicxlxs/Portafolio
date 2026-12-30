import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/contexts/LanguageContext"
import MotionProvider from "@/components/motion-provider"
import SmoothScroll from "@/components/smooth-scroll"
import CursorGlow from "@/components/cursor-glow"
import CursorRing from "@/components/cursor-ring"
import { IntroProvider } from "@/components/intro"
import ScrollProgress from "@/components/scroll-progress"
import CommandPalette from "@/components/command-palette"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, SOCIALS } from "@/lib/site"

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: "%s — Nicolas Vera" },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  keywords: ["Nicolas Vera", "portafolio", "ingeniería de software", "desarrollador full stack", "Next.js", "Angular", "IoT"],
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  openGraph: { type: "website", url: SITE_URL, siteName: SITE_NAME, title: SITE_TITLE, description: SITE_DESCRIPTION, locale: "es_PE" },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: "Software Engineering Student",
  sameAs: SOCIALS,
}

export const viewport: Viewport = {
  themeColor: "#050505",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`dark ${sans.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="grain bg-[#050505] text-neutral-100">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-transform focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <LanguageProvider>
          <MotionProvider>
          <SmoothScroll>
          <IntroProvider>
            <ScrollProgress />
            <CursorGlow />
            <CursorRing />
            <Header />
            <CommandPalette />
            <main id="main" tabIndex={-1} className="relative z-10 outline-none">{children}</main>
            <Footer />
          </IntroProvider>
          </SmoothScroll>
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
