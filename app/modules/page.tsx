import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ModulesPageContent } from "@/components/modules/modules-page-content"

export const metadata: Metadata = {
  title: "Modules - schoolPilot",
  description: "Explore all the powerful modules schoolPilot offers for complete school management.",
}

export default function ModulesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <ModulesPageContent />
      </main>
      <Footer />
    </div>
  )
}
