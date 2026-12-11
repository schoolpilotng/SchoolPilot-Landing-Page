"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
    roles,
    formatDate,
    type RoleDepartment,
    type Role,
} from "../content/roles"
import {
    Briefcase,
    MapPin,
    Clock,
    Building2,
    ArrowRight,
    Users,
    Heart,
    Compass,
    Sparkles,
    Mail,
    ExternalLink,
} from "lucide-react"

const departments: ("All" | RoleDepartment)[] = [
    "All",
    "Engineering",
    "Design",
    "Product",
    "Growth",
    "Operations",
    "Education",
]

const values = [
    {
        icon: Compass,
        title: "Build in the open",
        body: "We're early-stage and we say so. Honest communication — with schools and with each other — is non-negotiable.",
    },
    {
        icon: Heart,
        title: "Care about the craft",
        body: "Schools depend on what we build. We sweat the details because the people using schoolPilot deserve software that works.",
    },
    {
        icon: Users,
        title: "Stay close to schools",
        body: "Every decision is grounded in what actual schools need, not what looks good in a pitch deck.",
    },
]

export function CareersPageContent() {
    const [activeDept, setActiveDept] =
        useState<(typeof departments)[number]>("All")

    const hasRoles = roles.length > 0
    const filtered =
        activeDept === "All"
            ? roles
            : roles.filter((r) => r.department === activeDept)

    // Only show department filters that actually have roles
    const availableDepartments = departments.filter(
        (d) => d === "All" || roles.some((r) => r.department === d)
    )

    return (
        <>
            {/* Hero */}
            <section className="border-b border-border py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
                            <Briefcase className="h-4 w-4" />
                            Careers
                        </div>

                        <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
                            Help us build{" "}
                            <span className="text-primary">better school software</span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                            schoolPilot is early-stage and growing carefully. If you
                            want to build software that schools actually use — with a
                            small team and real ownership — you'll feel at home here.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-4">
                            <Button size="lg" asChild>
                                <Link href="#roles">
                                    See open roles
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/contact">Introduce yourself</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                            What we care about
                        </h2>
                        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                            Not perks lists — the things that actually shape how we
                            work day to day.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {values.map((v) => (
                            <div
                                key={v.title}
                                className="rounded-2xl border border-border bg-card p-6"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                                    <v.icon className="h-6 w-6" />
                                </div>
                                <h3 className="mt-5 text-lg font-semibold text-foreground">
                                    {v.title}
                                </h3>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    {v.body}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Roles */}
            <section
                id="roles"
                className="border-t border-border bg-card py-20 md:py-28"
            >
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                                Open roles
                            </h2>
                            <p className="mt-2 max-w-xl text-muted-foreground">
                                {hasRoles
                                    ? "We're hiring for the roles below. Don't see your fit? Reach out anyway — we're always happy to meet good people."
                                    : "We don't have any open roles right now, but we're growing. The best time to introduce yourself is before we post a role."}
                            </p>
                        </div>
                    </div>

                    {/* Filters — only show when there are roles */}
                    {hasRoles && availableDepartments.length > 2 && (
                        <div className="mt-8 flex flex-wrap items-center gap-2">
                            {availableDepartments.map((dept) => (
                                <button
                                    key={dept}
                                    onClick={() => setActiveDept(dept)}
                                    className={cn(
                                        "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                                        activeDept === dept
                                            ? "border-primary bg-primary text-primary-foreground"
                                            : "border-border bg-background text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    {dept}
                                </button>
                            ))}
                        </div>
                    )}

                    <div className="mt-10">
                        {hasRoles ? (
                            filtered.length > 0 ? (
                                <div className="space-y-4">
                                    {filtered.map((role) => (
                                        <RoleCard key={role.id} role={role} />
                                    ))}
                                </div>
                            ) : (
                                <div className="rounded-2xl border border-dashed border-border bg-background p-8 text-center md:p-12">
                                    <Building2 className="mx-auto h-10 w-10 text-muted-foreground" />
                                    <h3 className="mt-4 text-lg font-semibold text-foreground">
                                        No roles in this department yet
                                    </h3>
                                    <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                                        Try another department, or introduce yourself below —
                                        we keep great people in mind as we grow.
                                    </p>
                                    <Button
                                        variant="outline"
                                        className="mt-5"
                                        onClick={() => setActiveDept("All")}
                                    >
                                        View all roles
                                    </Button>
                                </div>
                            )
                        ) : (
                            <EmptyRolesState />
                        )}
                    </div>
                </div>
            </section>

            {/* Open application CTA */}
            <section className="border-t border-border py-20">
                <div className="mx-auto max-w-4xl px-6 text-center">
                    <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <Sparkles className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                        Not the right moment?
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                        Roles change as we grow. If you're interested in what we're
                        building, send a short note about yourself and what you'd
                        like to work on. We read every message and reply.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Button size="lg" asChild>
                            <Link href="mailto:careers@schoolpilot.app?subject=Introduction">
                                <Mail className="mr-2 h-4 w-4" />
                                Introduce yourself
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link href="/about">Learn about us</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    )
}

/* ---------- Sub-components ---------- */

function RoleCard({ role }: { role: Role }) {
    const [expanded, setExpanded] = useState(false)

    return (
        <div className="rounded-2xl border border-border bg-background p-6 transition-colors hover:border-primary/30">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-start">
                <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-foreground">
                            {role.department}
                        </span>
                        {role.postedAt && (
                            <span className="text-xs text-muted-foreground">
                                Posted {formatDate(role.postedAt)}
                            </span>
                        )}
                    </div>

                    <h3 className="mt-3 text-xl font-semibold text-foreground">
                        {role.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-4 w-4" />
                            {role.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-4 w-4" />
                            {role.workType}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Building2 className="h-4 w-4" />
                            {role.workMode}
                        </span>
                    </div>
                </div>

                <Button
                    variant="outline"
                    onClick={() => setExpanded((v) => !v)}
                    className="shrink-0"
                >
                    {expanded ? "Hide details" : "View details"}
                </Button>
            </div>

            {!expanded && (
                <p className="mt-4 line-clamp-2 text-sm text-muted-foreground">
                    {role.description}
                </p>
            )}

            {expanded && (
                <div className="mt-6 space-y-6 border-t border-border pt-6">
                    <p className="text-sm text-muted-foreground">
                        {role.description}
                    </p>

                    <div>
                        <h4 className="text-sm font-semibold text-foreground">
                            What you'll do
                        </h4>
                        <ul className="mt-2 space-y-1.5">
                            {role.responsibilities.map((r) => (
                                <li
                                    key={r}
                                    className="flex items-start gap-2 text-sm text-muted-foreground"
                                >
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                    {r}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-semibold text-foreground">
                            What we're looking for
                        </h4>
                        <ul className="mt-2 space-y-1.5">
                            {role.requirements.map((r) => (
                                <li
                                    key={r}
                                    className="flex items-start gap-2 text-sm text-muted-foreground"
                                >
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                                    {r}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {role.niceToHave && role.niceToHave.length > 0 && (
                        <div>
                            <h4 className="text-sm font-semibold text-foreground">
                                Nice to have
                            </h4>
                            <ul className="mt-2 space-y-1.5">
                                {role.niceToHave.map((r) => (
                                    <li
                                        key={r}
                                        className="flex items-start gap-2 text-sm text-muted-foreground"
                                    >
                                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                                        {r}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-3">
                        <Button asChild>
                            <Link href={role.applyUrl}>
                                Apply for this role
                                <ExternalLink className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href="/about">About schoolPilot</Link>
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}

function EmptyRolesState() {
    return (
        <div className="rounded-2xl border border-dashed border-border bg-background p-8 md:p-12">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-start">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                    <Briefcase className="h-7 w-7" />
                </div>
                <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-semibold text-foreground">
                            No open roles right now
                        </h3>
                        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-3 py-0.5 text-xs font-medium text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            Growing soon
                        </span>
                    </div>
                    <p className="mt-3 max-w-2xl text-muted-foreground">
                        schoolPilot is a small, early-stage team and we hire when
                        we're genuinely ready — not before. When a role opens, it
                        will appear here first. In the meantime, we're always glad
                        to hear from people who care about building better school
                        software.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                        <Button asChild>
                            <Link href="mailto:careers@schoolpilot.app?subject=Introduction">
                                <Mail className="mr-2 h-4 w-4" />
                                Send an introduction
                            </Link>
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href="/blog/why-we-built-schoolpilot">
                                Read why we're building this
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}