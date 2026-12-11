"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
    Rocket,
    GraduationCap,
    ClipboardCheck,
    FileText,
    MessageSquare,
    Users,
    ArrowRight,
    ArrowLeft,
    Clock,
    BookOpen,
    Lightbulb,
    CheckCircle2,
    Circle,
    ChevronRight,
} from "lucide-react"

type Step = {
    title: string
    body: string
    tip?: string
}

type Guide = {
    id: string
    name: string
    summary: string
    icon: React.ComponentType<{ className?: string }>
    difficulty: "Beginner" | "Intermediate"
    time: string
    steps: Step[]
}

const guides: Guide[] = [
    {
        id: "setup-school",
        name: "Set up your school",
        summary:
            "Create your school account, add classes, and invite your team — the first steps to getting schoolPilot running.",
        icon: Rocket,
        difficulty: "Beginner",
        time: "10 min",
        steps: [
            {
                title: "Create your school account",
                body: "Sign up with your school email address. Choose a name for your school and set a strong password. This account becomes the primary admin account for your school.",
                tip: "Use an email address your school controls (e.g. admin@yourschool.com) rather than a personal one, so access doesn't leave with one staff member.",
            },
            {
                title: "Add your academic terms",
                body: "Set up the current academic session and its terms (e.g. First Term, Second Term, Third Term). Term dates are used later when you prepare and publish results.",
            },
            {
                title: "Create your classes",
                body: "Add each class in your school (e.g. Primary 1A, JSS 2B). You'll assign students and teachers to these classes in the next steps.",
            },
            {
                title: "Invite teachers and staff",
                body: "From the user management area, invite teachers and staff by email. Assign each person the appropriate role so they can access only what they need.",
                tip: "You can invite people now and add more later — you don't need to have everyone ready on day one.",
            },
            {
                title: "Add your first students",
                body: "Create student records and assign each student to a class. Once students exist, attendance and results features become usable.",
            },
        ],
    },
    {
        id: "manage-students",
        name: "Add and manage students",
        summary:
            "Learn how to register students, edit their records, and keep your class lists accurate throughout the term.",
        icon: GraduationCap,
        difficulty: "Beginner",
        time: "8 min",
        steps: [
            {
                title: "Open the students section",
                body: "Navigate to Student Management from your dashboard. You'll see a list of existing students and a button to add a new one.",
            },
            {
                title: "Create a new student record",
                body: "Fill in the student's name, class, and any other required information. Save the record to add the student to your school.",
                tip: "Enter names exactly as they should appear on report cards — you'll thank yourself at results time.",
            },
            {
                title: "Edit an existing record",
                body: "Click on any student to open their details. Update information as needed and save your changes. Edits apply immediately.",
            },
            {
                title: "Assign students to classes",
                body: "If a student was created without a class, or needs to move classes, open their record and update the class assignment.",
            },
            {
                title: "Keep records consistent",
                body: "Review your class lists at the start of each term. Accurate records make attendance, results, and parent access work reliably.",
                tip: "Do a quick class-list review before publishing results — it's the easiest time to catch mistakes.",
            },
        ],
    },
    {
        id: "mark-attendance",
        name: "Mark daily attendance",
        summary:
            "Record daily attendance for your class and keep an organized history of student presence.",
        icon: ClipboardCheck,
        difficulty: "Beginner",
        time: "5 min",
        steps: [
            {
                title: "Open attendance for your class",
                body: "Go to Attendance and select the class you're marking. The list of students in that class appears for the current day.",
            },
            {
                title: "Mark each student present or absent",
                body: "Tap each student to toggle their status. Default is usually present, so you only need to mark absences.",
                tip: "If you mark most of the class present, set the default to present and only change the few absences — much faster.",
            },
            {
                title: "Review before saving",
                body: "Double-check your markings against your physical register. Attendance records are visible to school admins, so accuracy matters.",
            },
            {
                title: "Save the attendance",
                body: "Save the day's attendance. The record is stored and can be viewed later from the student or class attendance history.",
            },
            {
                title: "Correct a mistake",
                body: "If you marked a student incorrectly, reopen that day's attendance, adjust the status, and save again. Corrections are tracked.",
                tip: "Correct attendance as soon as you notice it — the same day is best.",
            },
        ],
    },
    {
        id: "prepare-results",
        name: "Prepare and publish results",
        summary:
            "Go from raw scores to a published term result that parents can view from their portal.",
        icon: FileText,
        difficulty: "Intermediate",
        time: "15 min",
        steps: [
            {
                title: "Confirm class and subject setup",
                body: "Before entering results, make sure every student you're grading is assigned to the right class and every subject is set up. Fixing this later is more work.",
                tip: "Do this at the start of the term, not the end — it saves hours.",
            },
            {
                title: "Enter scores into the broadsheet",
                body: "Open the class result broadsheet for the term. Enter each student's scores per subject. The broadsheet shows all students in a class against all subjects.",
            },
            {
                title: "Preview individual result cards",
                body: "Switch to a student's individual result card to confirm that totals, averages, and grades are calculated correctly. Check a handful of students before proceeding.",
            },
            {
                title: "Review the class before publishing",
                body: "Look for anomalies — missing scores, obvious typos, students with no subjects. This review step is your last chance to catch errors before parents see them.",
                tip: "Review with a second pair of eyes (e.g. a class teacher or head of year) for higher-stakes terms.",
            },
            {
                title: "Publish results",
                body: "Once you're confident, publish the results. Parents linked to those students can now view the result cards from their portal.",
            },
            {
                title: "Notify parents",
                body: "Let parents know results are available. They can log into the parent portal to view their child's results without visiting the school.",
            },
        ],
    },
    {
        id: "parent-portal",
        name: "Access results as a parent",
        summary:
            "A guide for parents: log in, link to your child, and view published term results.",
        icon: Users,
        difficulty: "Beginner",
        time: "5 min",
        steps: [
            {
                title: "Log in to the parent portal",
                body: "Use the login details your school provided. If you don't have an account yet, ask your child's school to send an invite.",
            },
            {
                title: "Link to your child",
                body: "On first login, you'll be prompted to link your account to your child's record. If you have more than one child at the school, you can link each one.",
                tip: "Make sure the name you enter matches your child's school record — that's how the system finds them.",
            },
            {
                title: "Open the results section",
                body: "Once linked, the results section shows published term results for your children. Results that haven't been published yet won't appear.",
            },
            {
                title: "View a result card",
                body: "Click on a term to open your child's individual result card. You'll see subjects, scores, and the overall performance summary.",
            },
            {
                title: "If results aren't visible",
                body: "If a term's results don't show, they may not have been published yet. Contact the school if you believe they should be available.",
                tip: "Results only appear after the school publishes them — this is a deliberate step, not a delay.",
            },
        ],
    },
    {
        id: "messaging",
        name: "Send a message",
        summary:
            "How teachers message colleagues and how parents message their child's teacher, all inside schoolPilot.",
        icon: MessageSquare,
        difficulty: "Beginner",
        time: "4 min",
        steps: [
            {
                title: "Open the messaging area",
                body: "From your dashboard, open the messaging section. You'll see existing conversations and a way to start a new one.",
            },
            {
                title: "Start a new conversation",
                body: "Choose who you want to message — a colleague if you're a teacher, or your child's teacher if you're a parent — then type your message and send.",
                tip: "Keep messages focused on one topic per conversation where possible — it makes history easier to follow.",
            },
            {
                title: "Reply to a conversation",
                body: "Open any existing conversation and type your reply. Both participants see messages in the same thread.",
            },
            {
                title: "Keep conversations organized",
                body: "Use the conversation list to find past messages. Each conversation is tied to the people involved, so school-related chats stay together.",
            },
        ],
    },
]

export function GuidesPageContent() {
    const [activeGuide, setActiveGuide] = useState<Guide | null>(null)

    const currentIndex = activeGuide
        ? guides.findIndex((g) => g.id === activeGuide.id)
        : -1
    const prevGuide = currentIndex > 0 ? guides[currentIndex - 1] : null
    const nextGuide =
        currentIndex >= 0 && currentIndex < guides.length - 1
            ? guides[currentIndex + 1]
            : null

    return (
        <>
            {/* Hero */}
            <section className="border-b border-border py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
                            <BookOpen className="h-4 w-4" />
                            Guides
                        </div>

                        <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
                            Step-by-step{" "}
                            <span className="text-primary">walkthroughs</span> for
                            schoolPilot
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                            Short, practical tutorials that walk you through common
                            tasks — from setting up your school to publishing term
                            results. No jargon, just steps.
                        </p>
                    </div>
                </div>
            </section>

            {/* List view */}
            {!activeGuide && (
                <section className="py-20 md:py-28">
                    <div className="mx-auto max-w-7xl px-6">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {guides.map((guide) => {
                                const Icon = guide.icon
                                return (
                                    <button
                                        key={guide.id}
                                        onClick={() => {
                                            setActiveGuide(guide)
                                            window.scrollTo({ top: 0, behavior: "smooth" })
                                        }}
                                        className="group flex flex-col items-start rounded-2xl border border-border bg-card p-6 text-left transition-all hover:border-primary/40 hover:shadow-sm"
                                    >
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                            <Icon className="h-6 w-6" />
                                        </div>

                                        <h2 className="mt-5 text-lg font-semibold text-foreground">
                                            {guide.name}
                                        </h2>

                                        <p className="mt-2 flex-1 text-sm text-muted-foreground">
                                            {guide.summary}
                                        </p>

                                        <div className="mt-5 flex w-full items-center justify-between border-t border-border pt-4">
                                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                                <span className="inline-flex items-center gap-1">
                                                    <Clock className="h-3.5 w-3.5" />
                                                    {guide.time}
                                                </span>
                                                <span className="inline-flex items-center gap-1">
                                                    <BookOpen className="h-3.5 w-3.5" />
                                                    {guide.steps.length} steps
                                                </span>
                                            </div>
                                            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                                                Read
                                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                            </span>
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* Detail view */}
            {activeGuide && (
                <section className="py-16 md:py-24">
                    <div className="mx-auto max-w-4xl px-6">
                        {/* Back link */}
                        <button
                            onClick={() => {
                                setActiveGuide(null)
                                window.scrollTo({ top: 0, behavior: "smooth" })
                            }}
                            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            All guides
                        </button>

                        {/* Guide header */}
                        <div className="flex items-start gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                <activeGuide.icon className="h-7 w-7" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-foreground md:text-4xl">
                                    {activeGuide.name}
                                </h1>
                                <p className="mt-2 text-muted-foreground">
                                    {activeGuide.summary}
                                </p>
                                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                    <span className="inline-flex items-center gap-1.5">
                                        <Clock className="h-4 w-4" />
                                        {activeGuide.time}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <BookOpen className="h-4 w-4" />
                                        {activeGuide.steps.length} steps
                                    </span>
                                    <span className="inline-flex items-center gap-1.5">
                                        <CheckCircle2 className="h-4 w-4" />
                                        {activeGuide.difficulty}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Steps */}
                        <div className="mt-12 space-y-4">
                            {activeGuide.steps.map((step, i) => (
                                <div
                                    key={step.title}
                                    className="relative rounded-2xl border border-border bg-card p-6 md:p-8"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                                            {i + 1}
                                        </div>
                                        <div className="flex-1">
                                            <h2 className="text-lg font-semibold text-foreground">
                                                {step.title}
                                            </h2>
                                            <p className="mt-2 text-muted-foreground">
                                                {step.body}
                                            </p>

                                            {step.tip && (
                                                <div className="mt-4 flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
                                                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                                    <p className="text-sm text-foreground">
                                                        <span className="font-medium">Tip: </span>
                                                        {step.tip}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Prev / next */}
                        <div className="mt-12 grid gap-4 border-t border-border pt-8 md:grid-cols-2">
                            {prevGuide ? (
                                <button
                                    onClick={() => {
                                        setActiveGuide(prevGuide)
                                        window.scrollTo({ top: 0, behavior: "smooth" })
                                    }}
                                    className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/40"
                                >
                                    <ArrowLeft className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary" />
                                    <div>
                                        <div className="text-xs text-muted-foreground">
                                            Previous guide
                                        </div>
                                        <div className="text-sm font-medium text-foreground">
                                            {prevGuide.name}
                                        </div>
                                    </div>
                                </button>
                            ) : (
                                <div />
                            )}

                            {nextGuide && (
                                <button
                                    onClick={() => {
                                        setActiveGuide(nextGuide)
                                        window.scrollTo({ top: 0, behavior: "smooth" })
                                    }}
                                    className="group flex items-center justify-end gap-3 rounded-xl border border-border bg-card p-4 text-right transition-colors hover:border-primary/40 md:text-right"
                                >
                                    <div>
                                        <div className="text-xs text-muted-foreground">
                                            Next guide
                                        </div>
                                        <div className="text-sm font-medium text-foreground">
                                            {nextGuide.name}
                                        </div>
                                    </div>
                                    <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary" />
                                </button>
                            )}
                        </div>

                        {/* Help CTA */}
                        <div className="mt-12 rounded-2xl border border-border bg-secondary p-6 md:p-8">
                            <h3 className="text-lg font-semibold text-foreground">
                                Still stuck?
                            </h3>
                            <p className="mt-2 text-muted-foreground">
                                If a step doesn't match what you're seeing, tell us —
                                clear feedback is how we improve these guides.
                            </p>
                            <div className="mt-4 flex flex-wrap gap-3">
                                <Button asChild>
                                    <Link href="/contact">
                                        Contact support
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button variant="outline" asChild>
                                    <Link href="/docs">Browse documentation</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            )}
        </>
    )
}