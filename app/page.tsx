import Hero from "@/components/hero"
import AboutMe from "@/components/about-me"
import Certifications from "@/components/certifications"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Contact from "@/components/contact"

export default function Home() {
  return (
    <>
      <Hero />
      <AboutMe />
      <Projects />
      <Skills />
      <Certifications />
      <Contact />
    </>
  )
}
