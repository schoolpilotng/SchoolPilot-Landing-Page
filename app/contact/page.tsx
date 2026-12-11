import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactPageContent } from "@/components/contact/contact-page-content"

export const metadata: Metadata = {
    title: "Contact - schoolPilot",
    description:
        "Get in touch with the schoolPilot team. Questions, feedback, demos, or just an introduction — we read and reply to every message.",
}

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <ContactPageContent />
            </main>
            <Footer />
        </div>
    )
}