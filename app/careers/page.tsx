import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CareersPageContent } from "@/components/careers/careers-page-content"

export const metadata: Metadata = {
    title: "Careers - schoolPilot",
    description:
        "Join the team building schoolPilot — a platform helping schools manage students, results, attendance, and communication in one place.",
}

export default function CareersPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <CareersPageContent />
            </main>
            <Footer />
        </div>
    )
}