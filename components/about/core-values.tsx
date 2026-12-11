import { Heart, Lightbulb, Shield, Users, Zap, Globe } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Student-Centered",
    description: "Every feature we build starts with one question: How does this improve outcomes for students?",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We continuously push boundaries, embracing new technologies to solve old problems in education.",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description: "Schools trust us with sensitive data. We honor that trust with enterprise-grade security and privacy.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We build with schools, not for them. Our product evolves through constant partnership and feedback.",
  },
  {
    icon: Zap,
    title: "Simplicity",
    description: "Powerful doesn't mean complicated. We obsess over making complex tasks feel effortless.",
  },
  {
    icon: Globe,
    title: "Accessibility",
    description: "Great education technology should be available to all schools, regardless of size or budget.",
  },
]

export function CoreValues() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Our Core Values
          </h2>
          <p className="mt-4 text-muted-foreground">
            The principles that guide every decision we make
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">{value.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
