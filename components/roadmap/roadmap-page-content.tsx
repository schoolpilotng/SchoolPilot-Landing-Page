
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  MessageSquare,
  ClipboardCheck,
  FileText,
  Sparkles,
  Lightbulb,
  Rocket,
  Users,
  Puzzle,
} from "lucide-react"

const currentFeatures = [
  {
    name: "Results Management",
    description:
      "Prepare result broadsheets, preview student result cards, and publish results for parents.",
    icon: FileText,
  },
  {
    name: "Attendance Management",
    description:
      "Mark and manage student attendance while keeping school attendance records organized.",
    icon: ClipboardCheck,
  },
  {
    name: "School Communication",
    description:
      "Allow teachers to communicate with one another and parents to chat with their children's teachers.",
    icon: MessageSquare,
  },
  {
    name: "Student & User Management",
    description:
      "Create classes, register students, manage users, and organize school information.",
    icon: GraduationCap,
  },
  {
    name: "Parent Portal",
    description:
      "Give parents access to their children's published term results through a dedicated portal.",
    icon: Users,
  },
]

const futurePlans = [
  {
    title: "More Administrative Tools",
    description:
      "Additional features to help schools manage their daily operations more effectively.",
    icon: Lightbulb,
  },
  {
    title: "Enhanced Communication",
    description:
      "More ways to keep parents, teachers, and school administrators connected.",
    icon: MessageSquare,
  },
  {
    title: "Smarter Academic Management",
    description:
      "More tools to support academic planning, student progress, and school reporting.",
    icon: Sparkles,
  },
  {
    title: "Third-Party Integrations",
    description:
      "Explore connections with useful educational and productivity tools as the platform grows.",
    icon: Puzzle,
  },
]

export function RoadMapPageContent() {
  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-border py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
              <Rocket className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Growing with Purpose
              </span>
            </div>

            <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
              Built for Today,{" "}
              <span className="text-primary">
                Ready for Tomorrow
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              schoolPilot is growing into a comprehensive school
              management platform. We're starting with the essential
              tools schools need today, with a bigger vision for
              tomorrow.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button size="lg" variant="outline" asChild>
                <Link href="/modules">
                  Explore Our Features
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Current Features */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Where We Are Today
            </span>

            <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
              Starting with What Schools Need Most
            </h2>

            <p className="mt-4 text-muted-foreground">
              Our first version focuses on essential tools that
              make everyday school management easier and more organized.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {currentFeatures.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.name}
                  className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>

                  <h3 className="text-lg font-semibold text-foreground">
                    {feature.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Future Development */}
      <section className="border-y border-border bg-secondary/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Looking Ahead
            </span>

            <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
              There's More to Come
            </h2>

            <p className="mt-4 text-muted-foreground">
              Our journey doesn't stop with the first version.
              We're looking ahead to new possibilities and improvements
              that will make schoolPilot even more useful to schools.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {futurePlans.map((plan) => {
              const Icon = plan.icon

              return (
                <div
                  key={plan.title}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>

                  <h3 className="text-lg font-semibold text-foreground">
                    {plan.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {plan.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-border bg-card p-8 text-center md:p-14">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Lightbulb className="h-7 w-7 text-primary" />
            </div>

            <h2 className="mt-6 text-3xl font-bold text-foreground md:text-4xl">
              Be Part of Our Journey
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              We believe the best school management solutions are
              built by understanding the people who use them.
              Have an idea, suggestion, or feature you'd love to see?
              We'd love to hear from you.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Share Your Ideas
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button size="lg" variant="outline" asChild>
                <Link href="/about">
                  Learn Our Story
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
