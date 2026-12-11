"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
    BookOpen,
    Rocket,
    GraduationCap,
    ClipboardCheck,
    FileText,
    MessageSquare,
    Users,
    ShieldCheck,
    Code2,
    ArrowRight,
    Clock,
    Check,
    Sparkles,
} from "lucide-react"

const guides = [
    {
        id: "getting-started",
        name: "Getting Started",
        description:
            "New to schoolPilot? Start here to learn the basics of setting up your school and getting your team onboard.",
        icon: Rocket,
        status: "available" as const,
        topics: [
            "What schoolPilot is and who it's for",
            "Creating your school account",
            "Setting up classes and academic terms",
            "Inviting teachers, staff, and parents",
            "Understanding user roles and permissions",
        ],
    },
    {
        id: "students",
        name: "Student & School Management",
        description:
            "Learn how to create student records, organize classes, and keep your school information up to date.",
        icon: GraduationCap,
        status: "available" as const,
        topics: [
            "Adding and editing student records",
            "Creating and organizing school classes",
            "Managing school information",
            "Keeping records consistent across the term",
        ],
    },
    {
        id: "results",
        name: "Results & Academic Management",
        description:
            "A step-by-step walkthrough of preparing result broadsheets, previewing report cards, and publishing results.",
        icon: FileText,
        status: "available" as const,
        topics: [
            "Preparing a class result broadsheet",
            "Previewing individual student result cards",
            "Reviewing class performance before publishing",
            "Publishing term results to parents",
        ],
    },
    {
        id: "attendance",
        name: "Attendance Management",
        description:
            "How to mark daily attendance, manage records, and track student presence throughout the term.",
        icon: ClipboardCheck,
        status: "available" as const,
        topics: [
            "Marking daily attendance",
            "Editing and correcting attendance records",
            "Viewing attendance history for a student or class",
        ],
    },
    {
        id: "communication",
        name: "School Communication",
        description:
            "Set up teacher-to-teacher and parent-to-teacher messaging so your school community stays connected.",
        icon: MessageSquare,
        status: "available" as const,
        topics: [
            "Starting a conversation with a colleague",
            "Messaging your child's teacher (parent guide)",
            "Keeping conversations organized",
        ],
    },
    {
        id: "parents",
        name: "Parent Portal",
        description:
            "A guide for parents: how to access your child's linked records and view published term results.",
        icon: Users,
        status: "available" as const,
        topics: [
            "Logging into the parent portal",
            "Linking your account to your child's records",
            "Viewing published term results",
            "What to do if results aren't visible yet",
        ],
    },
    {
        id: "users",
        name: "User & Access Management",
        description:
            "Create and manage user accounts, assign roles, and keep your school's access organized.",
        icon: ShieldCheck,
        status: "available" as const,
        topics: [
            "Creating user accounts",
            "Updating user information",
            "Understanding school user roles",
            "Removing or deactivating accounts",
        ],
    },
]

const apiTopics = [
    "Authentication & API keys",
    "Students & classes endpoints",
    "Results & broadsheets endpoints",
    "Attendance endpoints",
    "Messaging endpoints",
    "Webhooks for result publishing",
]

export function DocsPageContent() {
    const [activeGuide, setActiveGuide] = useState(guides[0])

    return (
        <>
            {/* Hero */}
            <section className="border-b border-border py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
                            <BookOpen className="h-4 w-4" />
                            Documentation
                        </div>

                        <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
                            Guides to help you{" "}
                            <span className="text-primary">get the most</span> out of
                            schoolPilot
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                            Clear, practical walkthroughs for every module. Start with
                            getting set up, then dive into the guides for each part of
                            your school's workflow.
                        </p>
                    </div>
                </div>
            </section>

            {/* Guides */}
            <section className="py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="mb-10">
                        <h2 className="text-2xl font-bold text-foreground">
                            Guides
                        </h2>
                        <p className="mt-2 text-muted-foreground">
                            Step-by-step help for each part of schoolPilot.
                        </p>
                    </div>

                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Guide selector */}
                        <div className="space-y-2 lg:col-span-1">
                            {guides.map((guide) => {
                                const Icon = guide.icon
                                return (
                                    <button
                                        key={guide.id}
                                        onClick={() => setActiveGuide(guide)}
                                        className={cn(
                                            "flex w-full items-center gap-4 rounded-lg border border-transparent p-4 text-left transition-all",
                                            activeGuide.id === guide.id
                                                ? "border-border bg-secondary"
                                                : "hover:bg-secondary/50"
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                                                activeGuide.id === guide.id
                                                    ? "bg-primary text-primary-foreground"
                                                    : "bg-muted text-muted-foreground"
                                            )}
                                        >
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <span
                                            className={cn(
                                                "font-medium",
                                                activeGuide.id === guide.id
                                                    ? "text-foreground"
                                                    : "text-muted-foreground"
                                            )}
                                        >
                                            {guide.name}
                                        </span>
                                    </button>
                                )
                            })}
                        </div>

                        {/* Guide detail */}
                        <div className="rounded-2xl border border-border bg-card p-8 lg:col-span-2">
                            <div className="flex items-start gap-4">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                    <activeGuide.icon className="h-7 w-7" />
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <h2 className="text-2xl font-semibold text-foreground">
                                            {activeGuide.name}
                                        </h2>
                                        <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 text-xs font-medium text-foreground">
                                            <Check className="h-3 w-3" />
                                            Guide available
                                        </span>
                                    </div>
                                    <p className="mt-2 text-muted-foreground">
                                        {activeGuide.description}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <h3 className="text-lg font-semibold text-foreground">
                                    What this guide covers
                                </h3>
                                <div className="mt-4 space-y-2">
                                    {activeGuide.topics.map((topic) => (
                                        <div
                                            key={topic}
                                            className="flex items-start gap-3 rounded-lg bg-secondary p-4"
                                        >
                                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                                            <span className="text-sm text-foreground">
                                                {topic}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 flex flex-wrap gap-4">
                                <Button asChild>
                                    <Link href="/contact">
                                        Request full guide access
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/modules">See all modules</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* API Reference — honest coming soon */}
            <section
                id="api"
                className="border-t border-border bg-card py-20 md:py-28"
            >
                <div className="mx-auto max-w-5xl px-6">
                    <div className="rounded-2xl border border-border bg-background p-8 md:p-12">
                        <div className="flex flex-col items-start gap-6 md:flex-row md:items-start">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                                <Code2 className="h-7 w-7" />
                            </div>

                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-3">
                                    <h2 className="text-2xl font-bold text-foreground">
                                        API Reference
                                    </h2>
                                    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-3 py-0.5 text-xs font-medium text-muted-foreground">
                                        <Clock className="h-3 w-3" />
                                        Coming soon
                                    </span>
                                </div>

                                <p className="mt-4 text-muted-foreground">
                                    We're building a public API so schools and developers
                                    can integrate schoolPilot with their existing tools.
                                    It isn't available yet, and we'd rather tell you that
                                    honestly than publish half-finished docs.
                                </p>

                                <p className="mt-3 text-muted-foreground">
                                    Here's what we're planning to cover when it launches:
                                </p>

                                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                    {apiTopics.map((topic) => (
                                        <div
                                            key={topic}
                                            className="flex items-start gap-3 rounded-lg border border-dashed border-border p-4"
                                        >
                                            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                                            <span className="text-sm text-muted-foreground">
                                                {topic}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-8 rounded-lg border border-primary/20 bg-primary/5 p-4">
                                    <p className="text-sm text-foreground">
                                        <span className="font-medium">
                                            Need API access for a specific integration?
                                        </span>{" "}
                                        We're happy to talk through your use case and keep you
                                        updated on progress.{" "}
                                        <Link
                                            href="/contact"
                                            className="font-medium text-primary underline underline-offset-4"
                                        >
                                            Get in touch
                                        </Link>
                                        .
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust / transparency footer CTA */}
            <section className="border-t border-border py-20">
                <div className="mx-auto max-w-4xl px-6 text-center">
                    <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                        Building in the open
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                        schoolPilot is an early-stage product, and we'd rather be
                        upfront about that. Our guides cover what's live today, and
                        our API reference will ship when it's genuinely ready. If
                        something in the docs is missing or unclear, tell us — your
                        feedback directly shapes what we build next.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Button size="lg" asChild>
                            <Link href="/contact">
                                Share feedback
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link href="/modules">Explore modules</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    )
}