"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Users,
  Calendar,
  BookOpen,
  MessageSquare,
  BarChart3,
  CreditCard,
  Bell,
  FileText,
} from "lucide-react"

const modules = [
  {
    id: "students",
    name: "Student Management",
    description: "Complete student profiles, enrollment tracking, and academic history in one place.",
    icon: Users,
    features: ["Student profiles & records", "Enrollment management", "Academic history", "Parent portal access"],
  },
  {
    id: "scheduling",
    name: "Scheduling",
    description: "Smart timetabling that optimizes resources and prevents conflicts automatically.",
    icon: Calendar,
    features: ["Automated timetables", "Room allocation", "Conflict detection", "Substitute management"],
  },
  {
    id: "curriculum",
    name: "Curriculum & Grades",
    description: "Manage lesson plans, assignments, and grading with powerful reporting tools.",
    icon: BookOpen,
    features: ["Lesson planning", "Assignment tracking", "Grade management", "Progress reports"],
  },
  {
    id: "communication",
    name: "Communication",
    description: "Keep parents, teachers, and students connected with integrated messaging.",
    icon: MessageSquare,
    features: ["In-app messaging", "Email integration", "Announcement broadcasts", "Translation support"],
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Data-driven insights to improve student outcomes and operational efficiency.",
    icon: BarChart3,
    features: ["Performance dashboards", "Attendance analytics", "Custom reports", "Trend analysis"],
  },
  {
    id: "finance",
    name: "Finance",
    description: "Streamline fee collection, invoicing, and financial reporting.",
    icon: CreditCard,
    features: ["Fee management", "Online payments", "Invoice generation", "Financial reports"],
  },
  {
    id: "notifications",
    name: "Notifications",
    description: "Automated alerts for attendance, grades, events, and important updates.",
    icon: Bell,
    features: ["Push notifications", "SMS alerts", "Email reminders", "Custom triggers"],
  },
  {
    id: "documents",
    name: "Documents",
    description: "Centralized document storage with easy sharing and access controls.",
    icon: FileText,
    features: ["Document storage", "Digital forms", "E-signatures", "Access permissions"],
  },
]

export function ModulesSection() {
  const [activeModule, setActiveModule] = useState(modules[0])

  return (
    <section id="modules" className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">
            Everything you need.{" "}
            <span className="text-primary">All in one place.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Powerful modules designed to handle every aspect of school management,
            from enrollment to graduation.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {/* Module selector */}
          <div className="space-y-2 lg:col-span-1">
            {modules.map((module) => {
              const Icon = module.icon
              return (
                <button
                  key={module.id}
                  onClick={() => setActiveModule(module)}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-lg border border-transparent p-4 text-left transition-all",
                    activeModule.id === module.id
                      ? "border-border bg-secondary"
                      : "hover:bg-secondary/50"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                      activeModule.id === module.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={cn(
                      "font-medium",
                      activeModule.id === module.id
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {module.name}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Module details */}
          <div className="rounded-2xl border border-border bg-card p-8 lg:col-span-2">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <activeModule.icon className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-foreground">
                  {activeModule.name}
                </h3>
                <p className="mt-2 text-muted-foreground">{activeModule.description}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {activeModule.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 rounded-lg bg-secondary p-4"
                >
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
