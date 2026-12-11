import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogPageContent } from "@/components/blog/blog-page-content"

export const metadata: Metadata = {
    title: "Blog - schoolPilot",
    description:
        "News, product updates, and insights on school management from the schoolPilot team.",
}

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <BlogPageContent />
            </main>
            <Footer />
        </div>
    )
}