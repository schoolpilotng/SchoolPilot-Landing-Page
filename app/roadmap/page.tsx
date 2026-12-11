import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { RoadMapPageContent } from "@/components/roadmap/roadmap-page-content"

export const metadata: Metadata = {
  title: "Integrations - schoolPilot",
  description: "Connect schoolPilot with the tools you already use. Explore our integrations with Google, Microsoft, Zoom, and more.",
}

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <RoadMapPageContent />
      </main>
      <Footer />
    </div>
  )
}
