import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PricingPageContent } from "@/components/pricing/pricing-page-content"

export const metadata: Metadata = {
  title: "Pricing - schoolPilot",
  description: "Simple, transparent pricing for schools of all sizes. Start your 30-day free trial today.",
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <PricingPageContent />
      </main>
      <Footer />
    </div>
  )
}
