import { Star } from "lucide-react"

const testimonials = [
  {
    quote:
      "schoolPilot transformed how we manage our school. What used to take hours now takes minutes. Our teachers can focus on teaching, not paperwork.",
    author: "Dr. Sarah Mitchell",
    role: "Principal",
    school: "Westbrook Academy",
    rating: 5,
  },
  {
    quote:
      "The parent communication features alone are worth it. We've seen a 40% increase in parent engagement since switching to schoolPilot.",
    author: "Michael Chen",
    role: "Head of Administration",
    school: "Lincoln International School",
    rating: 5,
  },
  {
    quote:
      "Finally, a school management system that actually understands what educators need. The analytics help us make data-driven decisions every day.",
    author: "Amanda Rodriguez",
    role: "IT Director",
    school: "Sunrise District Schools",
    rating: 5,
  },
  {
    quote:
      "Implementation was seamless and the support team was incredible. We were up and running in just two weeks with full staff training.",
    author: "James Wilson",
    role: "Superintendent",
    school: "Metro Public Schools",
    rating: 5,
  },
  {
    quote:
      "The scheduling module saved us countless hours. Automatic conflict detection and room allocation are game-changers for our operations.",
    author: "Lisa Park",
    role: "Operations Manager",
    school: "Evergreen Preparatory",
    rating: 5,
  },
  {
    quote:
      "As a parent, I love being able to see my children's progress in real-time. The app is intuitive and keeps me connected to their education.",
    author: "David Thompson",
    role: "Parent",
    school: "Oakdale Elementary",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-t border-border bg-card py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">
            Loved by <span className="text-primary">educators worldwide</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Join thousands of schools that have transformed their operations with
            schoolPilot.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col rounded-xl border border-border bg-background p-6"
            >
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 text-foreground">
                {`"${testimonial.quote}"`}
              </blockquote>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-medium text-foreground">
                  {testimonial.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="font-medium text-foreground">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.school}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
