import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WebinarsPageContent } from "@/components/webinars/webinars-page-content"

export const metadata: Metadata = {
    title: "Webinars - schoolPilot",
    description:
        "Join live schoolPilot webinars or catch up on recorded sessions. Live sessions announced here; recordings coming soon.",
}

export default function WebinarsPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <WebinarsPageContent />
            </main>
            <Footer />
        </div>
    )
}