import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TestimonialsPageContent } from "@/components/testimonials/testimonials-page-content"

export const metadata: Metadata = {
  title: "Testimonials - schoolPilot",
  description: "See what educators, administrators, and parents say about schoolPilot.",
}

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <TestimonialsPageContent />
      </main>
      <Footer />
    </div>
  )
}
