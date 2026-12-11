import { CheckCircle2 } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Quick Setup",
    description: "Get started in minutes with our guided onboarding. Import your existing data or start fresh—our Lagos-based team handles migration for you.",
    points: [
      "Import students, staff, and class schedules",
      "Customise for Nigerian curriculum (6-3-3-4 system)",
      "Dedicated onboarding specialist included",
    ],
  },
  {
    number: "02",
    title: "Connect Everyone",
    description: "Bring your entire school community onto one platform. Teachers, bursars, parents, and students all stay in sync—even with SMS for areas with limited internet.",
    points: [
      "Role-based access for proprietors to teachers",
      "WhatsApp and SMS notifications for parents",
      "Works on any device including basic smartphones",
    ],
  },
  {
    number: "03",
    title: "Transform Operations",
    description: "Watch your school run more efficiently than ever. Automate tasks, track fees in Naira, and focus on what matters most—quality education.",
    points: [
      "Automated attendance and continuous assessment",
      "Term-by-term analytics and report cards",
      "WAEC/NECO preparation tracking",
    ],
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground">
            Simple Process
          </div>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            How schoolPilot works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From signup to transformation in three simple steps
          </p>
        </div>

        <div className="mt-16 space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-8 h-px bg-border -translate-y-1/2 z-0" />
              )}
              
              <div className="relative z-10">
                <div className="text-6xl font-bold text-primary/20">
                  {step.number}
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {step.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
