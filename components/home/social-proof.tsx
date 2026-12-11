import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Star, ArrowRight, Quote } from "lucide-react"

const featuredTestimonial = {
  quote: "schoolPilot transformed how we operate. What used to take hours now takes minutes. Our teachers can finally focus on teaching, and parents appreciate the real-time updates on their children's progress.",
  author: "Mrs. Adaeze Okonkwo",
  role: "Proprietress",
  school: "Bright Star International School, Lagos",
  rating: 5,
}

const logos = [
  "Corona Schools",
  "Chrisland Schools",
  "Greensprings School",
  "Lead British School",
  "FGGC Benin",
  "King's College Lagos",
]

export function SocialProof() {
  return (
    <section className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        {/* Featured testimonial */}
        <div className="relative mx-auto max-w-4xl rounded-3xl border border-border bg-card p-8 md:p-12">
          <Quote className="absolute top-8 left-8 h-12 w-12 text-primary/20" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-1">
              {Array.from({ length: featuredTestimonial.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            
            <blockquote className="mt-6 text-xl font-medium text-foreground md:text-2xl leading-relaxed">
              &ldquo;{featuredTestimonial.quote}&rdquo;
            </blockquote>
            
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="font-semibold text-foreground">
                  {featuredTestimonial.author}
                </div>
                <div className="text-sm text-muted-foreground">
                  {featuredTestimonial.role}, {featuredTestimonial.school}
                </div>
              </div>
              
              <Button variant="outline" asChild>
                <Link href="/testimonials" className="gap-2">
                  Read More Stories
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Trusted by logos */}
        <div className="mt-20">
          <p className="text-center text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Trusted by leading Nigerian schools
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {logos.map((logo) => (
              <div
                key={logo}
                className="text-lg font-semibold text-muted-foreground/50 transition-colors hover:text-muted-foreground"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
