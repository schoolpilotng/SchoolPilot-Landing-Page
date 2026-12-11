
"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Users,
  ClipboardCheck,
  FileText,
  MessageSquare,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  Check,
} from "lucide-react"

const modules = [
  {
    id: "students",
    name: "Student & School Management",
    description:
      "Manage student records, school classes, and users from one organized platform.",
    longDescription:
      "Keep your school's information organized and accessible. schoolPilot makes it easier to create classes, register students, manage user accounts, update records, and organize essential school information.",
    icon: GraduationCap,
    features: [
      "Create and manage student records",
      "Register and edit student information",
      "Create and organize school classes",
      "Create and manage user accounts",
      "Update and maintain school records",
      "Organize essential school information",
    ],
    benefits: [
      "Keep school records organized",
      "Simplify student administration",
      "Manage school information in one place",
    ],
  },
  {
    id: "results",
    name: "Results & Academic Management",
    description:
      "Prepare result broadsheets, preview report cards, and publish results for parents.",
    longDescription:
      "Simplify the process of managing student academic results. From preparing class result broadsheets to previewing individual result cards and publishing completed results, schoolPilot helps schools manage their end-of-term academic records.",
    icon: FileText,
    features: [
      "Manage student academic results",
      "Prepare class result broadsheets",
      "Preview individual student result cards",
      "Review class academic performance",
      "Publish completed term results",
      "Allow parents to access published results",
    ],
    benefits: [
      "Simplify end-of-term result processing",
      "Keep academic records organized",
      "Make published results accessible to parents",
    ],
  },
  {
    id: "attendance",
    name: "Attendance Management",
    description:
      "Record and manage student attendance to keep track of daily school participation.",
    longDescription:
      "Make attendance management easier for your school. Teachers and authorized school staff can mark and manage student attendance, helping schools maintain organized attendance records and monitor student presence.",
    icon: ClipboardCheck,
    features: [
      "Mark daily student attendance",
      "Manage attendance records",
      "Track student presence and absence",
      "Maintain organized attendance information",
      "Access student attendance records",
    ],
    benefits: [
      "Simplify daily attendance marking",
      "Maintain accurate attendance records",
      "Make attendance information easier to access",
    ],
  },
  {
    id: "communication",
    name: "School Communication",
    description:
      "Connect teachers with one another and make parent-teacher communication easier.",
    longDescription:
      "Improve communication within your school community. schoolPilot provides an integrated chat system that allows teachers to communicate with fellow teachers and gives parents a convenient way to communicate directly with their children's teachers.",
    icon: MessageSquare,
    features: [
      "Teacher-to-teacher messaging",
      "Parent-to-teacher messaging",
      "Direct communication within the platform",
      "Keep school-related conversations organized",
      "Connect parents with their children's teachers",
    ],
    benefits: [
      "Improve communication among teachers",
      "Strengthen parent-teacher relationships",
      "Keep important conversations accessible",
    ],
  },
  {
    id: "parents",
    name: "Parent Portal",
    description:
      "Give parents convenient access to their children's published academic results.",
    longDescription:
      "Keep parents connected to their children's academic journey. Through the parent portal, parents can access their children's school information and view published term results without needing to visit the school just to collect a result card.",
    icon: Users,
    features: [
      "Dedicated parent access",
      "Access children's linked school records",
      "View published term results",
      "View individual student result cards",
      "Stay informed about academic performance",
    ],
    benefits: [
      "Keep parents connected to school",
      "Make published results accessible",
      "Improve access to academic information",
    ],
  },
  {
    id: "users",
    name: "User & Access Management",
    description:
      "Create and manage school users while keeping school information organized.",
    longDescription:
      "Manage the people who use your school's platform. Create user accounts, update user information, and organize access for the different members of your school community.",
    icon: ShieldCheck,
    features: [
      "Create school user accounts",
      "Edit and update user information",
      "Manage student records",
      "Organize school users",
      "Support different school user roles",
    ],
    benefits: [
      "Keep user information organized",
      "Simplify account administration",
      "Manage school users centrally",
    ],
  },
]

export function ModulesPageContent() {
  const [activeModule, setActiveModule] = useState(modules[0])

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-border py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
              Everything your school needs,
              {" "}
              <span className="text-primary">
                in one place
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              From student records and attendance to academic results
              and parent-teacher communication, schoolPilot brings
              essential school management activities together in
              one convenient platform.
            </p>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 lg:grid-cols-3">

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
                  <h2 className="text-2xl font-semibold text-foreground">
                    {activeModule.name}
                  </h2>

                  <p className="mt-2 text-muted-foreground">
                    {activeModule.longDescription}
                  </p>
                </div>
              </div>

              {/* Features */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-foreground">
                  Key Features
                </h3>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {activeModule.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3 rounded-lg bg-secondary p-4"
                    >
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span className="text-sm text-foreground">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-foreground">
                  How It Helps Your School
                </h3>

                <div className="mt-4 flex flex-wrap gap-3">
                  {activeModule.benefits.map((benefit) => (
                    <span
                      key={benefit}
                      className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-foreground"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild>
                  <Link href="/contact">
                    Get in Touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <Button variant="outline" asChild>
                  <Link href="/about">
                    Learn About Us
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Growth CTA */}
      <section className="border-t border-border bg-card py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            And we're just getting started.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            schoolPilot is continuously evolving. We have an exciting
            vision for the future, with more features and improvements
            planned to make school management even easier.
            Join us as we build a better way to manage schools.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/contact">
                Connect With Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button size="lg" variant="outline" asChild>
              <Link href="/about">
                Our Story
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
