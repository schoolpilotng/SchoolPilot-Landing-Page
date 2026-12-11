import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturesHighlight } from "@/components/home/features-highlight"
import { HowItWorks } from "@/components/home/how-it-works"
import { SocialProof } from "@/components/home/social-proof"
import { ExploreSection } from "@/components/home/explore-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturesHighlight />
      <HowItWorks />
      <SocialProof />
      <ExploreSection />
      <CTASection />
      <Footer />
    </main>
  )
}
