import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Star, Quote, ArrowRight } from "lucide-react"

const featuredTestimonials = [
  {
    quote:
      "schoolPilot transformed how we manage our school. What used to take hours now takes minutes. Our teachers can focus on teaching, not paperwork. The Lagos team was incredibly supportive throughout our implementation.",
    author: "Mrs. Adaeze Okonkwo",
    role: "Proprietress",
    school: "Bright Star International School",
    location: "Lekki, Lagos",
    rating: 5,
    stats: { students: "1,200", timesSaved: "15 hrs/week" },
  },
  {
    quote:
      "The WhatsApp and SMS notifications are game-changers. We've seen a 40% increase in parent engagement since switching to schoolPilot. Parents love tracking their children's continuous assessment scores in real-time.",
    author: "Mr. Chukwuemeka Nwosu",
    role: "Director of Studies",
    school: "Excel Academy",
    location: "Port Harcourt, Rivers",
    rating: 5,
    stats: { students: "2,500", engagement: "+40%" },
  },
  {
    quote:
      "Finally, a school management system built for Nigerian schools. The WAEC/NECO tracking and term-based reporting match exactly how we operate. Our students' exam preparation has improved significantly.",
    author: "Alhaji Ibrahim Musa",
    role: "Principal",
    school: "Crescent Secondary School",
    location: "Kaduna",
    rating: 5,
    stats: { schools: "3 branches", students: "4,500" },
  },
]

const testimonials = [
  {
    quote: "Implementation was seamless and the Lagos team was incredible. We were up and running in just two weeks with full staff training across our three branches.",
    author: "Chief Emeka Obi",
    role: "Chairman/Proprietor",
    school: "Nobel International Schools, Abuja",
    rating: 5,
  },
  {
    quote: "The timetable module saved us countless hours. Automatic conflict detection for our JSS and SSS classes is a game-changer for our VP Academics.",
    author: "Mrs. Folake Adeyemi",
    role: "Vice Principal Academics",
    school: "Victory College, Ikeja",
    rating: 5,
  },
  {
    quote: "As a parent, I love being able to see my children's CA scores and exam results in real-time. The app keeps me connected even when I travel for work.",
    author: "Dr. Ngozi Eze",
    role: "Parent",
    school: "Greenfield Academy, Enugu",
    rating: 5,
  },
  {
    quote: "The finance module has completely streamlined our school fees collection. We've reduced late payments by 45% in just one term.",
    author: "Mr. Tunde Bakare",
    role: "Bursar",
    school: "Lagos State Model College",
    rating: 5,
  },
  {
    quote: "Recording CA scores used to be tedious. Now with schoolPilot, I can update grades from my phone during free periods. Very convenient!",
    author: "Mr. Yakubu Aliyu",
    role: "Mathematics Teacher",
    school: "Government Secondary School, Kano",
    rating: 5,
  },
  {
    quote: "The document management system has made us virtually paperless. Finding student records that used to take 20 minutes now takes seconds.",
    author: "Mrs. Blessing Okoro",
    role: "School Registrar",
    school: "Hillcrest Schools, Abuja",
    rating: 5,
  },
  {
    quote: "Our group of schools deployed schoolPilot across 8 branches in Lagos and Ogun. The centralised reporting has been invaluable for our management.",
    author: "Mr. Adeolu Johnson",
    role: "Group Operations Director",
    school: "Premier Schools Group",
    rating: 5,
  },
  {
    quote: "The SMS notification system is perfect. I get alerted immediately when a student is absent, allowing me to reach parents on WhatsApp straight away.",
    author: "Mrs. Amina Mohammed",
    role: "Student Affairs Coordinator",
    school: "Federal Government College, Sokoto",
    rating: 5,
  },
  {
    quote: "Integration with our existing systems was smooth. Our teachers picked it up quickly, and the offline mode works great when NEPA takes light!",
    author: "Mr. Chisom Ibe",
    role: "ICT Coordinator",
    school: "St. Patrick's College, Asaba",
    rating: 5,
  },
]

const stats = [
  { value: "1,500+", label: "Nigerian Schools" },
  { value: "400,000+", label: "Students managed" },
  { value: "36", label: "States covered" },
  { value: "4.9/5", label: "Average rating" },
]

export function TestimonialsPageContent() {
  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-border py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
              Loved by{" "}
              <span className="text-primary">Nigerian educators</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              Join over 1,500 schools across Nigeria that have transformed their 
              operations with schoolPilot. Here is what they have to say.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Featured Stories
          </h2>
          <p className="mt-2 text-muted-foreground">
            In-depth looks at how schools are succeeding with schoolPilot.
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {featuredTestimonials.map((testimonial) => (
              <div
                key={testimonial.author}
                className="flex flex-col rounded-xl border border-border bg-card p-6"
              >
                <Quote className="h-8 w-8 text-primary/30" />
                
                <div className="mt-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>

                <blockquote className="mt-4 flex-1 text-foreground">
                  {`"${testimonial.quote}"`}
                </blockquote>

                <div className="mt-6 flex items-center gap-4 border-t border-border pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-lg font-medium text-foreground">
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
                    <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                  </div>
                </div>

                <div className="mt-4 flex gap-4 rounded-lg bg-secondary p-3">
                  {Object.entries(testimonial.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-lg font-semibold text-foreground">{value}</div>
                      <div className="text-xs capitalize text-muted-foreground">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="border-t border-border bg-card py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-2xl font-bold text-foreground md:text-3xl">
            What our users say
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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

      {/* Video Testimonials Placeholder */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-border bg-card p-8 md:p-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                See schoolPilot in action
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Watch video case studies from schools that have transformed their
                operations with schoolPilot.
              </p>
              <Button className="mt-8 gap-2" size="lg" asChild>
                <Link href="/resources/webinars">
                  Watch Case Studies
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-border bg-card py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Join thousands of schools
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Start your 30-day free trial today and see why schools love schoolPilot.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/signup">Start Free Trial</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">Request Demo</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
