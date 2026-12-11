"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
    Mail,
    MessageSquare,
    Building2,
    GraduationCap,
    Lightbulb,
    Users,
    ArrowRight,
    CheckCircle2,
    Clock,
    MapPin,
    Send,
    Loader2,
} from "lucide-react"

const contactReasons = [
    {
        id: "school",
        icon: GraduationCap,
        label: "I'm a school",
        description: "Interested in using schoolPilot, or want a walkthrough.",
        email: "schools@schoolpilot.app",
    },
    {
        id: "support",
        icon: MessageSquare,
        label: "I need help",
        description: "Already using schoolPilot and need support with something.",
        email: "support@schoolpilot.app",
    },
    {
        id: "feedback",
        icon: Lightbulb,
        label: "I have feedback",
        description: "An idea, a bug, or something we could do better.",
        email: "feedback@schoolpilot.app",
    },
    {
        id: "other",
        icon: Users,
        label: "Something else",
        description: "Partnerships, press, careers, or anything in between.",
        email: "hello@schoolpilot.app",
    },
]

type FormState = "idle" | "submitting" | "success" | "error"

export function ContactPageContent() {
    const [selectedReason, setSelectedReason] = useState(contactReasons[0])
    const [formState, setFormState] = useState<FormState>("idle")
    const [form, setForm] = useState({
        name: "",
        email: "",
        school: "",
        message: "",
    })

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setFormState("submitting")

        try {
            // Replace with your real endpoint when ready:
            // await fetch("/api/contact", { method: "POST", body: JSON.stringify({ ...form, reason: selectedReason.id }) })
            await new Promise((r) => setTimeout(r, 800)) // placeholder
            setFormState("success")
        } catch {
            setFormState("error")
        }
    }

    return (
        <>
            {/* Hero */}
            <section className="border-b border-border py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
                            <Mail className="h-4 w-4" />
                            Contact
                        </div>

                        <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
                            Talk to a{" "}
                            <span className="text-primary">real person</span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                            Whether you're a school exploring schoolPilot, a user who
                            needs help, or someone with an idea — pick the closest
                            reason below and we'll point you to the right place. We
                            read and reply to every message.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact form + info */}
            <section className="py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="grid gap-8 lg:grid-cols-3">
                        {/* Left: reasons + direct contact */}
                        <div className="space-y-6 lg:col-span-1">
                            <div>
                                <h2 className="text-lg font-semibold text-foreground">
                                    What's this about?
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Choose the closest match — it helps us route your
                                    message to the right person.
                                </p>
                            </div>

                            <div className="space-y-2">
                                {contactReasons.map((reason) => {
                                    const Icon = reason.icon
                                    const isActive = selectedReason.id === reason.id
                                    return (
                                        <button
                                            key={reason.id}
                                            onClick={() => setSelectedReason(reason)}
                                            className={cn(
                                                "flex w-full items-start gap-3 rounded-lg border p-4 text-left transition-all",
                                                isActive
                                                    ? "border-primary bg-primary/5"
                                                    : "border-border bg-card hover:border-primary/30"
                                            )}
                                        >
                                            <div
                                                className={cn(
                                                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                                                    isActive
                                                        ? "bg-primary text-primary-foreground"
                                                        : "bg-muted text-muted-foreground"
                                                )}
                                            >
                                                <Icon className="h-4 w-4" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-sm font-medium text-foreground">
                                                    {reason.label}
                                                </div>
                                                <div className="mt-0.5 text-xs text-muted-foreground">
                                                    {reason.description}
                                                </div>
                                            </div>
                                        </button>
                                    )
                                })}
                            </div>

                            {/* Direct contact */}
                            <div className="rounded-xl border border-border bg-card p-5">
                                <h3 className="text-sm font-semibold text-foreground">
                                    Prefer email?
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Reach us directly at the address for your topic.
                                </p>
                                <a
                                    href={`mailto:${selectedReason.email}`}
                                    className="mt-3 inline-flex items-center gap-2 break-all text-sm font-medium text-primary hover:underline"
                                >
                                    <Mail className="h-4 w-4 shrink-0" />
                                    {selectedReason.email}
                                </a>
                            </div>

                            {/* Response time */}
                            <div className="rounded-xl border border-border bg-secondary p-5">
                                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                                    <Clock className="h-4 w-4 text-primary" />
                                    When to expect a reply
                                </div>
                                <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                                    <li>· School enquiries: within 1–2 business days</li>
                                    <li>· Support: within 1 business day</li>
                                    <li>· Everything else: usually within a week</li>
                                </ul>
                                <p className="mt-2 text-xs text-muted-foreground">
                                    We're a small team — replies come from real people,
                                    which is why we don't promise instant responses.
                                </p>
                            </div>
                        </div>

                        {/* Right: form */}
                        <div className="lg:col-span-2">
                            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                                {formState === "success" ? (
                                    <div className="py-8 text-center">
                                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                                            <CheckCircle2 className="h-7 w-7 text-primary" />
                                        </div>
                                        <h3 className="mt-4 text-xl font-semibold text-foreground">
                                            Message sent
                                        </h3>
                                        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                                            Thanks for reaching out. We've received your
                                            message and will reply to{" "}
                                            <span className="font-medium text-foreground">
                                                {form.email || "your email"}
                                            </span>{" "}
                                            as soon as we can.
                                        </p>
                                        <div className="mt-6 flex flex-wrap justify-center gap-3">
                                            <Button
                                                variant="outline"
                                                onClick={() => {
                                                    setFormState("idle")
                                                    setForm({ name: "", email: "", school: "", message: "" })
                                                }}
                                            >
                                                Send another message
                                            </Button>
                                            <Button asChild>
                                                <Link href="/">Back to home</Link>
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="flex items-start gap-3 border-b border-border pb-5">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                                <selectedReason.icon className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h2 className="text-lg font-semibold text-foreground">
                                                    {selectedReason.label}
                                                </h2>
                                                <p className="text-sm text-muted-foreground">
                                                    {selectedReason.description}
                                                </p>
                                            </div>
                                        </div>

                                        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                                            <div className="grid gap-4 sm:grid-cols-2">
                                                <div>
                                                    <label
                                                        htmlFor="name"
                                                        className="mb-1.5 block text-sm font-medium text-foreground"
                                                    >
                                                        Your name
                                                    </label>
                                                    <input
                                                        id="name"
                                                        type="text"
                                                        required
                                                        value={form.name}
                                                        onChange={(e) =>
                                                            setForm((f) => ({ ...f, name: e.target.value }))
                                                        }
                                                        placeholder="Jane Doe"
                                                        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                                    />
                                                </div>

                                                <div>
                                                    <label
                                                        htmlFor="email"
                                                        className="mb-1.5 block text-sm font-medium text-foreground"
                                                    >
                                                        Email address
                                                    </label>
                                                    <input
                                                        id="email"
                                                        type="email"
                                                        required
                                                        value={form.email}
                                                        onChange={(e) =>
                                                            setForm((f) => ({ ...f, email: e.target.value }))
                                                        }
                                                        placeholder="jane@yourschool.com"
                                                        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <label
                                                    htmlFor="school"
                                                    className="mb-1.5 block text-sm font-medium text-foreground"
                                                >
                                                    School{" "}
                                                    <span className="font-normal text-muted-foreground">
                                                        (optional)
                                                    </span>
                                                </label>
                                                <input
                                                    id="school"
                                                    type="text"
                                                    value={form.school}
                                                    onChange={(e) =>
                                                        setForm((f) => ({ ...f, school: e.target.value }))
                                                    }
                                                    placeholder="Name of your school"
                                                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                                />
                                            </div>

                                            <div>
                                                <label
                                                    htmlFor="message"
                                                    className="mb-1.5 block text-sm font-medium text-foreground"
                                                >
                                                    Message
                                                </label>
                                                <textarea
                                                    id="message"
                                                    required
                                                    rows={6}
                                                    value={form.message}
                                                    onChange={(e) =>
                                                        setForm((f) => ({ ...f, message: e.target.value }))
                                                    }
                                                    placeholder="Tell us a bit about what you need or what's on your mind…"
                                                    className="w-full resize-y rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                                                />
                                            </div>

                                            {formState === "error" && (
                                                <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                                                    Something went wrong sending your message.
                                                    Please try again, or email us directly at{" "}
                                                    <a
                                                        href={`mailto:${selectedReason.email}`}
                                                        className="font-medium underline"
                                                    >
                                                        {selectedReason.email}
                                                    </a>
                                                    .
                                                </div>
                                            )}

                                            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                                                <p className="text-xs text-muted-foreground">
                                                    We'll only use your details to reply to this
                                                    message.
                                                </p>
                                                <Button
                                                    type="submit"
                                                    disabled={formState === "submitting"}
                                                >
                                                    {formState === "submitting" ? (
                                                        <>
                                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                            Sending…
                                                        </>
                                                    ) : (
                                                        <>
                                                            Send message
                                                            <Send className="ml-2 h-4 w-4" />
                                                        </>
                                                    )}
                                                </Button>
                                            </div>
                                        </form>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Alternate ways to reach us */}
            <section className="border-t border-border bg-card py-20">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                            Other ways to reach us
                        </h2>
                        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                            Different conversations go to different inboxes — pick
                            whichever fits.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        <ContactCard
                            icon={GraduationCap}
                            title="Schools"
                            body="For schools interested in schoolPilot, demos, or onboarding."
                            email="schools@schoolpilot.app"
                            actionLabel="Browse modules"
                            actionHref="/modules"
                        />
                        <ContactCard
                            icon={Building2}
                            title="Partnerships & press"
                            body="Integrations, collaborations, or media enquiries."
                            email="hello@schoolpilot.app"
                            actionLabel="About schoolPilot"
                            actionHref="/about"
                        />
                        <ContactCard
                            icon={Users}
                            title="Careers"
                            body="Interested in joining? Introduce yourself anytime."
                            email="careers@schoolpilot.app"
                            actionLabel="See careers"
                            actionHref="/careers"
                        />
                    </div>
                </div>
            </section>

            {/* Helpful links */}
            <section className="border-t border-border py-20">
                <div className="mx-auto max-w-4xl px-6">
                    <div className="rounded-2xl border border-border bg-secondary p-8 text-center md:p-10">
                        <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                            Looking for something specific?
                        </h2>
                        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                            Most questions are answered in our docs and guides. It's
                            often the fastest way to get unblocked.
                        </p>
                        <div className="mt-6 flex flex-wrap justify-center gap-3">
                            <Button asChild>
                                <Link href="/docs">
                                    Documentation
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <Button variant="outline" asChild>
                                <Link href="/guides">Step-by-step guides</Link>
                            </Button>
                            <Button variant="outline" asChild>
                                <Link href="/webinars">Webinars</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

/* ---------- Sub-components ---------- */

function ContactCard({
    icon: Icon,
    title,
    body,
    email,
    actionLabel,
    actionHref,
}: {
    icon: React.ComponentType<{ className?: string }>
    title: string
    body: string
    email: string
    actionLabel: string
    actionHref: string
}) {
    return (
        <div className="flex flex-col rounded-2xl border border-border bg-background p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-foreground">{title}</h3>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">{body}</p>

            <a
                href={`mailto:${email}`}
                className="mt-4 inline-flex items-center gap-2 break-all text-sm font-medium text-primary hover:underline"
            >
                <Mail className="h-4 w-4 shrink-0" />
                {email}
            </a>

            <Link
                href={actionHref}
                className="mt-4 inline-flex items-center gap-1 border-t border-border pt-4 text-sm font-medium text-foreground hover:text-primary"
            >
                {actionLabel}
                <ArrowRight className="h-4 w-4" />
            </Link>
        </div>
    )
}