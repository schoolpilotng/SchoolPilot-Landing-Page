"use client"

import { 
  Zap, 
  Shield, 
  Globe, 
  Clock, 
  Users, 
  TrendingUp 
} from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Works Offline",
    description: "Designed for Nigeria's connectivity challenges. Continue working offline and sync when back online.",
  },
  {
    icon: Shield,
    title: "NDPR Compliant",
    description: "Your data is protected with enterprise-grade encryption and full compliance with Nigeria's data protection regulations.",
  },
  {
    icon: Globe,
    title: "Access Anywhere",
    description: "Cloud-based platform optimised for low bandwidth. Teachers, parents, and staff stay connected from anywhere in Nigeria.",
  },
  {
    icon: Clock,
    title: "Save 45% of Admin Time",
    description: "Automate repetitive tasks like attendance,school result tracking, and term report generation.",
  },
  {
    icon: Users,
    title: "Parent Engagement",
    description: "Keep parents connected with real-time updates via SMS, WhatsApp notifications, and a dedicated parent portal.",
  },
  {
    icon: TrendingUp,
    title: "Data-Driven Insights",
    description: "Track student performance across terms, identify improvement areas and Make informed decisions with actionable insights.",
  },
]

export function FeaturesHighlight() {
  return (
    <section className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Why Nigerian schools choose schoolPilot
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to run a modern Nigerian school, from primary to secondary level.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50 hover:bg-card/80"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
