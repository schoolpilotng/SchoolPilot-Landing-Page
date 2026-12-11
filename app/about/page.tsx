import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { MissionVision } from "@/components/about/mission-vision"
import { OurStory } from "@/components/about/our-story"
import { CoreValues } from "@/components/about/core-values"
import { TeamSection } from "@/components/about/team-section"
import { AboutCta } from "@/components/about/about-cta"

export const metadata: Metadata = {
  title: "About Us - schoolPilot",
  description: "Learn about schoolPilot's mission to transform education through innovative school management technology. Meet our team and discover our vision for the future of education.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <AboutHero />
      <MissionVision />
      <OurStory />
      <CoreValues />
      <TeamSection />
      <AboutCta />
      <Footer />
    </main>
  )
}
