export type RoleDepartment =
    | "Engineering"
    | "Design"
    | "Product"
    | "Growth"
    | "Operations"
    | "Education"

export type WorkType = "Full-time" | "Part-time" | "Contract" | "Internship"
export type WorkMode = "Remote" | "Hybrid" | "On-site"

export type Role = {
    id: string
    title: string
    department: RoleDepartment
    location: string
    workType: WorkType
    workMode: WorkMode
    description: string
    responsibilities: string[]
    requirements: string[]
    niceToHave?: string[]
    /** Where "Apply" goes — email or form URL */
    applyUrl: string
    /** Optional: leave undefined to hide the "posted" line */
    postedAt?: string
}

export const roles: Role[] = [
    // Example — remove or keep as a template for your first real role
    {
        id: "founding-engineer",
        title: "Founding Engineer",
        department: "Engineering",
        location: "Lagos, Nigeria",
        workType: "Full-time",
        workMode: "Hybrid",
        description:
            "Help shape the core of schoolPilot — a platform that's already being used by real schools. You'll work directly with the founders on product and infrastructure decisions.",
        responsibilities: [
            "Build and ship features across the stack (Next.js, TypeScript, Postgres)",
            "Work closely with the founders on product direction",
            "Own features end-to-end, from spec to deployment",
            "Help establish engineering conventions as the team grows",
        ],
        requirements: [
            "2+ years building production web applications",
            "Strong TypeScript and React experience",
            "Comfortable working in an early-stage, fast-moving environment",
            "Clear written communication — we work async a lot",
        ],
        niceToHave: [
            "Experience with Next.js App Router",
            "Background in EdTech or school systems",
            "Comfortable with Tailwind CSS and shadcn/ui",
        ],
        applyUrl: "mailto:careers@schoolpilot.app?subject=Founding%20Engineer",
        postedAt: "2026-11-01",
    },
]

export function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })
}