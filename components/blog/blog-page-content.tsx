"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { posts, formatDate, type PostCategory } from "../content/posts"
import {
    Newspaper,
    ArrowRight,
    Clock,
    Rss,
} from "lucide-react"

const categories: ("All" | PostCategory)[] = [
    "All",
    "Product updates",
    "School management",
    "Insights",
    "Behind the build",
]

export function BlogPageContent() {
    const [activeCategory, setActiveCategory] =
        useState<(typeof categories)[number]>("All")

    const featured = posts.find((p) => p.featured)
    const rest = posts.filter((p) => !p.featured)

    const filtered =
        activeCategory === "All"
            ? rest
            : rest.filter((p) => p.category === activeCategory)

    return (
        <>
            {/* Hero */}
            <section className="border-b border-border py-20 md:py-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="text-center">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
                            <Newspaper className="h-4 w-4" />
                            Blog
                        </div>

                        <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
                            News &amp; insights from{" "}
                            <span className="text-primary">schoolPilot</span>
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                            Product updates, practical notes on school management, and
                            honest dispatches from an early-stage team building in
                            the open.
                        </p>
                    </div>
                </div>
            </section>

            {/* Featured post */}
            {featured && (
                <section className="py-16 md:py-20">
                    <div className="mx-auto max-w-7xl px-6">
                        <Link
                            href={`/blog/${featured.slug}`}
                            className="group block overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/40"
                        >
                            <div className="grid md:grid-cols-2">
                                {/* Visual side */}
                                <div className="relative flex min-h-[220px] items-center justify-center bg-primary/10 p-8 md:min-h-[300px]">
                                    <div className="absolute left-6 top-6">
                                        <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                                            Featured
                                        </span>
                                    </div>
                                    <Newspaper className="h-16 w-16 text-primary/40" />
                                </div>

                                {/* Content side */}
                                <div className="flex flex-col justify-center p-8 md:p-10">
                                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                        <span className="rounded-full border border-border bg-secondary px-3 py-0.5 font-medium text-foreground">
                                            {featured.category}
                                        </span>
                                        <span className="inline-flex items-center gap-1">
                                            <Clock className="h-3.5 w-3.5" />
                                            {featured.readTime}
                                        </span>
                                    </div>

                                    <h2 className="mt-4 text-2xl font-bold text-foreground md:text-3xl">
                                        {featured.title}
                                    </h2>
                                    <p className="mt-3 text-muted-foreground">
                                        {featured.excerpt}
                                    </p>

                                    <div className="mt-6 flex items-center justify-between">
                                        <div className="text-sm text-muted-foreground">
                                            {featured.author.name} ·{" "}
                                            {formatDate(featured.publishedAt)}
                                        </div>
                                        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                                            Read
                                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </div>
                </section>
            )}

            {/* Filters + grid */}
            <section className="pb-20 md:pb-28">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex flex-wrap items-center gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={cn(
                                    "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                                    activeCategory === cat
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {filtered.length > 0 ? (
                        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filtered.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40"
                                >
                                    <div className="flex items-center gap-2 text-xs">
                                        <span className="rounded-full border border-border bg-secondary px-2.5 py-0.5 font-medium text-foreground">
                                            {post.category}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-muted-foreground">
                                            <Clock className="h-3 w-3" />
                                            {post.readTime}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-lg font-semibold text-foreground">
                                        {post.title}
                                    </h3>
                                    <p className="mt-2 flex-1 text-sm text-muted-foreground">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                                        <span>{formatDate(post.publishedAt)}</span>
                                        <span className="inline-flex items-center gap-1 font-medium text-primary">
                                            Read
                                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-10 rounded-2xl border border-dashed border-border bg-card p-8 text-center md:p-12">
                            <Newspaper className="mx-auto h-10 w-10 text-muted-foreground" />
                            <h3 className="mt-4 text-lg font-semibold text-foreground">
                                Nothing in this category yet
                            </h3>
                            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                                We're still early — posts get added as we ship and learn.
                                Try another category, or check back soon.
                            </p>
                            <Button
                                variant="outline"
                                className="mt-5"
                                onClick={() => setActiveCategory("All")}
                            >
                                View all posts
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            {/* Newsletter CTA — honest, not pushy */}
            <section className="border-t border-border bg-card py-20">
                <div className="mx-auto max-w-4xl px-6 text-center">
                    <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                        <Rss className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold text-foreground md:text-4xl">
                        Follow along
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                        We post when there's something worth saying — new features,
                        lessons from building schoolPilot, and practical notes for
                        schools. No fixed schedule, no filler.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                        <Button size="lg" asChild>
                            <Link href="/contact">
                                Get updates
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <Link href="/webinars">See webinars</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </>
    )
}