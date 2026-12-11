export type PostCategory =
    | "Product updates"
    | "School management"
    | "Insights"
    | "Behind the build"

export type Post = {
    slug: string
    title: string
    excerpt: string
    category: PostCategory
    author: {
        name: string
        role: string
    }
    publishedAt: string // ISO date
    readTime: string
    /** Simple paragraph-based content. Swap for MDX later. */
    content: { heading?: string; paragraphs: string[] }[]
    featured?: boolean
}

export const posts: Post[] = [
    {
        slug: "why-we-built-schoolpilot",
        title: "Why we're building schoolPilot",
        excerpt:
            "Schools juggle spreadsheets, WhatsApp groups, and paper result cards. We think there's a better way — and we're building it in the open.",
        category: "Behind the build",
        author: { name: "The schoolPilot team", role: "Founders" },
        publishedAt: "2026-10-15",
        readTime: "4 min read",
        featured: true,
        content: [
            {
                paragraphs: [
                    "Most schools we've spoken to are running on a patchwork of tools: a spreadsheet for student records, a WhatsApp group for parent communication, a paper register for attendance, and a stack of result cards at the end of each term.",
                    "None of these tools talk to each other. Information gets re-entered three or four times. Parents wait weeks for results they could have seen the day they were ready.",
                ],
            },
            {
                heading: "What we're building",
                paragraphs: [
                    "schoolPilot brings the core parts of school management into one platform: student records, attendance, academic results, and communication between teachers and parents.",
                    "We're not trying to replace everything a school does on day one. We're starting with the workflows that cause the most friction, and building outward from there.",
                ],
            },
            {
                heading: "Building in the open",
                paragraphs: [
                    "schoolPilot is early-stage. Rather than pretend otherwise, we want to be upfront about what's live, what's coming, and what we're still figuring out. Our docs and guides will always reflect that honestly.",
                    "If you're a school and something in this product would genuinely help you, we'd love to hear from you. The best version of schoolPilot will be shaped by the schools using it.",
                ],
            },
        ],
    },
    {
        slug: "preparing-term-results-without-the-chaos",
        title: "Preparing term results without the end-of-term chaos",
        excerpt:
            "Results week doesn't have to mean late nights and re-entered scores. A few habits at the start of term make publishing results painless.",
        category: "School management",
        author: { name: "The schoolPilot team", role: "Founders" },
        publishedAt: "2026-10-02",
        readTime: "5 min read",
        content: [
            {
                paragraphs: [
                    "End-of-term results are one of the highest-stakes moments in a school's calendar. Parents are waiting, teachers are entering scores under time pressure, and every mistake is visible.",
                    "The schools that handle this best aren't doing anything heroic at the end of term. They front-load the work.",
                ],
            },
            {
                heading: "1. Confirm class and subject setup early",
                paragraphs: [
                    "The single biggest source of results-week pain is discovering that a student isn't in the right class, or that a subject wasn't set up, halfway through entering scores.",
                    "Review class lists and subject assignments in the first two weeks of term. Fixing them then takes minutes. Fixing them at results time takes hours.",
                ],
            },
            {
                heading: "2. Enter scores as you go",
                paragraphs: [
                    "Where possible, have teachers enter scores after each assessment rather than saving everything for the end. It spreads the work out and makes errors easier to catch.",
                ],
            },
            {
                heading: "3. Review before publishing, not after",
                paragraphs: [
                    "Preview a handful of result cards before publishing anything. Check totals, averages, and grades against what you expect. It's the cheapest moment to catch mistakes.",
                ],
            },
        ],
    },
    {
        slug: "whats-coming-next-for-schoolpilot",
        title: "What's coming next for schoolPilot",
        excerpt:
            "A short look at what's live today, what we're working on, and what's further out — so you know what to expect.",
        category: "Product updates",
        author: { name: "The schoolPilot team", role: "Founders" },
        publishedAt: "2026-09-20",
        readTime: "3 min read",
        content: [
            {
                heading: "Live today",
                paragraphs: [
                    "Student and school management, attendance, academic results, school communication, and the parent portal are all live. These are the modules we'd point any new school to first.",
                ],
            },
            {
                heading: "In progress",
                paragraphs: [
                    "We're working on recorded webinar sessions and a public API so schools can integrate schoolPilot with tools they already use. Neither is ready yet — we'll announce them here when they are.",
                ],
            },
            {
                heading: "Further out",
                paragraphs: [
                    "We have ideas for fees, timetabling, and more detailed reporting. We're not committing to dates for these yet. Schools using schoolPilot today will help shape the priority order.",
                ],
            },
        ],
    },
]

export function getPostBySlug(slug: string) {
    return posts.find((p) => p.slug === slug)
}

export function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })
}