import { HeroGate } from "@/components/intro"
import AboutMe from "@/components/about-me"
import Certifications from "@/components/certifications"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Contact from "@/components/contact"

export default function Home() {
  return (
    <>
      <HeroGate />
      <AboutMe />
      <Projects />
      <Skills />
      <Certifications />
      <Contact />
    </>
  )
}
