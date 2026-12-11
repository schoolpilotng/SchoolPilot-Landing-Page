import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { GuidesPageContent } from "@/components/guides/guides-page-content"

export const metadata: Metadata = {
    title: "Guides - schoolPilot",
    description:
        "Step-by-step tutorials to help you set up and get the most out of schoolPilot.",
}

export default function GuidesPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <GuidesPageContent />
            </main>
            <Footer />
        </div>
    )
}