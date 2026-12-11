import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  ArrowRight, 
  LayoutGrid, 
  Puzzle, 
  CreditCard, 
  MessageSquareQuote 
} from "lucide-react"

const exploreLinks = [
  {
    icon: LayoutGrid,
    title: "Modules",
    description: "Explore our comprehensive suite of tools for every aspect of school management.",
    href: "/modules",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Puzzle,
    title: "Integrations",
    description: "Connect with the tools you already use—Google, Microsoft, Zoom, and more.",
    href: "/roadmap",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    icon: CreditCard,
    title: "Pricing",
    description: "Transparent pricing that scales with your school. No hidden fees, ever.",
    href: "/pricing",
    color: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    icon: MessageSquareQuote,
    title: "Testimonials",
    description: "Hear from educators and administrators who transformed their schools.",
    href: "/testimonials",
    color: "from-amber-500/20 to-amber-500/5",
  },
]

export function ExploreSection() {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Explore schoolPilot
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Discover everything our platform has to offer for your school
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {exploreLinks.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/50"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 transition-opacity group-hover:opacity-100`} />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-foreground">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                
                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <Link href="/about" className="gap-2">
              Learn More About Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
