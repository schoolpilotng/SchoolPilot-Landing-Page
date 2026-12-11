import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DocsPageContent } from "@/components/documentation/documentation-page-content"

export const metadata: Metadata = {
    title: "Documentation - schoolPilot",
    description:
        "Guides and resources to help you get the most out of schoolPilot. API references coming soon.",
}

export default function DocsPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <DocsPageContent />
            </main>
            <Footer />
        </div>
    )
}