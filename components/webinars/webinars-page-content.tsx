"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    Radio,
    Video,
    CalendarDays,
    Clock,
    PlayCircle,
    Bell,
    ArrowRight,
    Users,
    Sparkles,
    CheckCircle2,
} from "lucide-react"

/**
 * Live session data.
 * Empty for now — populate this array when you schedule a session.
 * Example shape:
 * {
 *   id: "results-walkthrough-oct",
 *   title: "Preparing and publishing term results",
 *   description: "A live walkthrough of the results workflow, with Q&A.",
 *   date: "2026-11-20",          // ISO date
 *   time: "4:00 PM WAT",
 *   duration: "45 min",
 *   host: "schoolPilot team",
 *   registerUrl: "/contact",     // or a real registration link
 *   status: "upcoming" as const, // "upcoming" | "live"
 * }
 */
type LiveSession = {
    id: string
    title: string
    description: string
    date: string
    time: string
    duration: string
    host: string
    registerUrl: string
    status: "upcoming" | "live"
}

const liveSessions: LiveSession[] = []

/**
 * Recordings — none yet. When you have them, add entries here.
 * The section below already handles the "empty" state gracefully.
 */
type Recording = {
    id: string
    title: string
    description: string
    duration: string
    recordedOn: string
    watchUrl: string
    topics: string[]
}

const recordings: Recording[] = []

const plannedTopics = [
    "Getting your school set up from scratch",
    "Preparing and publishing term results",
    "Using the parent portal effectively",
    "Managing attendance day to day",
    "School communication: teachers and parents",
]

export function WebinarsPageContent() {
    const hasLiveSessions = liveSessions.length > 0
    const hasRecordings = recordings.length > 0

    return (
        <>
            {/* Hero */}
            <section className="border-b border-border py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
                            <Radio className="h-4 w-4" />
                            Webinars
                        </div>

                        <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
                            Learn schoolPilot{" "}
                            <span className="text-primary">live</span> and on your
                            own time
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                            We run live walkthroughs and Q&amp;A sessions for school
                            admins and teachers. Recordings will be available here as
                            we grow — for now, live sessions are how we stay close to
                            the schools using schoolPilot.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-4">
                            <Button size="lg" asChild>
                                <Link href="#live">
                                    See live sessions
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/contact">
                                    Request a session
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Live / Upcoming */}
            <section id="live" className="py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                                </span>
                                Live &amp; upcoming
                            </div>
                            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
                                Live sessions
                            </h2>
                            <p className="mt-2 max-w-xl text-muted-foreground">
                                Interactive walkthroughs hosted by the schoolPilot team.
                                Bring your questions — sessions include Q&amp;A.
                            </p>
                        </div>
                    </div>

                    <div className="mt-10">
                        {hasLiveSessions ? (
                            <div className="grid gap-6 md:grid-cols-2">
                                {liveSessions.map((session) => (
                                    <LiveSessionCard key={session.id} session={session} />
                                ))}
                            </div>
                        ) : (
                            <EmptyState
                                icon={CalendarDays}
                                title="No sessions scheduled yet"
                                body="We're planning our first live walkthroughs. Leave your email and we'll let you know as soon as the first session is announced — no spam, just the dates."
                                primaryLabel="Get notified"
                                primaryHref="/contact"
                                secondaryLabel="See planned topics"
                                secondaryHref="#planned"
                            />
                        )}
                    </div>
                </div>
            </section>

            {/* Recorded */}
            <section
                id="recorded"
                className="border-t border-border bg-card py-20 md:py-28"
            >
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                                <Video className="h-3.5 w-3.5" />
                                Recorded sessions
                            </div>
                            <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
                                Watch on your own time
                            </h2>
                            <p className="mt-2 max-w-xl text-muted-foreground">
                                Recordings of past sessions will live here. We're not
                                there yet — rather than show empty players, we'd rather
                                tell you that plainly and let you know when it changes.
                            </p>
                        </div>
                    </div>

                    <div className="mt-10">
                        {hasRecordings ? (
                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {recordings.map((rec) => (
                                    <RecordingCard key={rec.id} recording={rec} />
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-dashed border-border bg-background p-8 md:p-12">
                                <div className="flex flex-col items-start gap-6 md:flex-row md:items-start">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                                        <PlayCircle className="h-7 w-7" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-3">
                                            <h3 className="text-xl font-semibold text-foreground">
                                                Recordings coming soon
                                            </h3>
                                            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-3 py-0.5 text-xs font-medium text-muted-foreground">
                                                <Clock className="h-3 w-3" />
                                                Not yet available
                                            </span>
                                        </div>
                                        <p className="mt-3 text-muted-foreground">
                                            We're recording our first live sessions soon.
                                            Once they're edited and captioned, they'll appear
                                            here — each with a short summary and the topics
                                            covered, so you can jump to what's relevant.
                                        </p>

                                        <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                                            {[
                                                "Full session recordings",
                                                "Topic timestamps",
                                                "Captions where possible",
                                                "Linked guides and docs",
                                            ].map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-2 text-sm text-muted-foreground"
                                                >
                                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="mt-6 flex flex-wrap gap-3">
                                            <Button asChild>
                                                <Link href="/contact">
                                                    <Bell className="mr-2 h-4 w-4" />
                                                    Notify me when recordings are live
                                                </Link>
                                            </Button>
                                            <Button variant="outline" asChild>
                                                <Link href="/guides">Browse step-by-step guides</Link>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Planned topics */}
            <section id="planned" className="border-t border-border py-20">
                <div className="mx-auto max-w-5xl px-6">
                    <div className="text-center">
                        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                            <Sparkles className="h-3.5 w-3.5" />
                            Planned topics
                        </div>
                        <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl">
                            What we're planning to cover
                        </h2>
                        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                            These are the topics we're lining up for upcoming live
                            sessions and recordings. If one of them matters to your
                            school, tell us — it helps us prioritize.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-3 sm:grid-cols-2">
                        {plannedTopics.map((topic) => (
                            <div
                                key={topic}
                                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
                            >
                                <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                <span className="text-sm text-foreground">{topic}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center md:p-8">
                        <h3 className="text-lg font-semibold text-foreground">
                            Have a topic you'd like covered?
                        </h3>
                        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
                            We build sessions around real questions from schools.
                            Tell us what you'd find useful and we'll factor it into
                            the schedule.
                        </p>
                        <div className="mt-5 flex flex-wrap justify-center gap-3">
                            <Button asChild>
                                <Link href="/contact">
                                    Suggest a topic
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <Button variant="outline" asChild>
                                <Link href="/docs">Read the docs</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

/* ---------- Sub-components ---------- */

function LiveSessionCard({ session }: { session: LiveSession }) {
    const isLive = session.status === "live"

    return (
        <div className="flex flex-col rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
                <span
                    className={
                        isLive
                            ? "inline-flex items-center gap-2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
                            : "inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground"
                    }
                >
                    {isLive ? (
                        <>
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-foreground/60" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-foreground" />
                            </span>
                            Live now
                        </>
                    ) : (
                        <>
                            <CalendarDays className="h-3.5 w-3.5" />
                            Upcoming
                        </>
                    )}
                </span>
                <span className="text-xs text-muted-foreground">
                    {session.duration}
                </span>
            </div>

            <h3 className="mt-4 text-lg font-semibold text-foreground">
                {session.title}
            </h3>
            <p className="mt-2 flex-1 text-sm text-muted-foreground">
                {session.description}
            </p>

            <div className="mt-5 space-y-1.5 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    {session.date}
                </div>
                <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {session.time}
                </div>
                <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    {session.host}
                </div>
            </div>

            <Button className="mt-6 w-full" asChild>
                <Link href={session.registerUrl}>
                    {isLive ? "Join now" : "Register"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </div>
    )
}

function RecordingCard({ recording }: { recording: Recording }) {
    return (
        <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-background">
            {/* Thumbnail placeholder — replace with real image when available */}
            <div className="relative flex aspect-video items-center justify-center bg-muted">
                <PlayCircle className="h-12 w-12 text-muted-foreground" />
                <span className="absolute bottom-2 right-2 rounded bg-background/90 px-2 py-0.5 text-xs text-foreground">
                    {recording.duration}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold text-foreground">
                    {recording.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {recording.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                    {recording.topics.map((t) => (
                        <span
                            key={t}
                            className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs text-muted-foreground"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                    <span>{recording.recordedOn}</span>
                    <Link
                        href={recording.watchUrl}
                        className="inline-flex items-center gap-1 font-medium text-primary"
                    >
                        Watch
                        <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                </div>
            </div>
        </div>
    )
}

function EmptyState({
    icon: Icon,
    title,
    body,
    primaryLabel,
    primaryHref,
    secondaryLabel,
    secondaryHref,
}: {
    icon: React.ComponentType<{ className?: string }>
    title: string
    body: string
    primaryLabel: string
    primaryHref: string
    secondaryLabel: string
    secondaryHref: string
}) {
    return (
        <div className="rounded-2xl border border-dashed border-border bg-card p-8 md:p-12">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                    <Icon className="h-7 w-7" />
                </div>
                <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground">{title}</h3>
                    <p className="mt-2 max-w-2xl text-muted-foreground">{body}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                        <Button asChild>
                            <Link href={primaryHref}>
                                <Bell className="mr-2 h-4 w-4" />
                                {primaryLabel}
                            </Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href={secondaryHref}>{secondaryLabel}</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}