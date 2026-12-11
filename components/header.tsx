"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { GraduationCap, Menu, X, ChevronDown, Blocks, Rocket, DollarSign, MessageSquareQuote, BookOpen, FileText, Video, Newspaper } from "lucide-react"
import { useState } from "react"

const productLinks = [
  { href: "/modules", label: "Modules", description: "Explore all platform features", icon: Blocks },
  { href: "/roadmap", label: "Roadmap", description: "Discover what's coming to schoolPilot", icon: Rocket },
  { href: "/pricing", label: "Pricing", description: "Plans for every school size", icon: DollarSign },
  // { href: "/testimonials", label: "Testimonials", description: "Hear from our customers", icon: MessageSquareQuote },
]

const resourcesLinks = [
  { href: "/documentation", label: "Documentation", description: "Guides and API reference", icon: BookOpen },
  { href: "/guides", label: "Guides", description: "Step-by-step tutorials", icon: FileText },
  { href: "/webinars", label: "Webinars", description: "Live and recorded sessions", icon: Video },
  { href: "/blog", label: "Blog", description: "News and insights", icon: Newspaper },
]

interface NavDropdownProps {
  label: string
  links: typeof productLinks
  isActive: (href: string) => boolean
}

function NavDropdown({ label, links, isActive }: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        onClick={() => setIsOpen(!isOpen)}
      >
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      <div
        className={`absolute left-1/2 top-full pt-2 -translate-x-1/2 transition-all duration-200 ${isOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
          }`}
      >
        <div className="w-72 rounded-xl border border-border bg-card p-2 shadow-xl shadow-black/20">
          {links.map((link, index) => {
            const Icon = link.icon
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-secondary ${isActive(link.href) ? "bg-secondary" : ""
                  }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <span className={`block text-sm font-medium transition-colors group-hover:text-foreground ${isActive(link.href) ? "text-primary" : "text-foreground"
                    }`}>
                    {link.label}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {link.description}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileProductOpen, setMobileProductOpen] = useState(false)
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false
    return pathname === href
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary transition-transform duration-200 group-hover:scale-110">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-semibold text-foreground">schoolPilot</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          <Link
            href="/about"
            className={`text-sm transition-all duration-200 hover:text-foreground ${isActive("/about") ? "text-primary font-medium" : "text-muted-foreground"
              }`}
          >
            About
          </Link>

          <NavDropdown label="Product" links={productLinks} isActive={isActive} />
          <NavDropdown label="Resources" links={resourcesLinks} isActive={isActive} />
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" size="sm" asChild className="transition-all duration-200 hover:bg-secondary">
            <Link href="/login">Log in</Link>
          </Button>
          <Button size="sm" asChild className="transition-all duration-200 hover:scale-105">
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <div className="relative h-6 w-6">
            <Menu className={`absolute inset-0 h-6 w-6 text-foreground transition-all duration-200 ${mobileMenuOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"}`} />
            <X className={`absolute inset-0 h-6 w-6 text-foreground transition-all duration-200 ${mobileMenuOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`} />
          </div>
        </button>
      </div>

      <div className={`overflow-hidden border-t border-border bg-background transition-all duration-300 lg:hidden ${mobileMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0 border-t-0"}`}>
        <nav className="flex flex-col gap-1 px-6 py-4">
          <Link
            href="/about"
            className={`rounded-md px-3 py-2 text-sm transition-colors hover:bg-secondary ${isActive("/about") ? "text-primary font-medium" : "text-muted-foreground"
              }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>

          {/* Mobile Product Dropdown */}
          <div>
            <button
              onClick={() => setMobileProductOpen(!mobileProductOpen)}
              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary"
            >
              Product
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobileProductOpen ? "rotate-180" : ""}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-200 ${mobileProductOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
              <div className="ml-3 border-l border-border pl-3 pt-1">
                {productLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-secondary ${isActive(link.href) ? "text-primary font-medium" : "text-muted-foreground"
                        }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Icon className="h-4 w-4" />
                      {link.label}
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Mobile Resources Dropdown */}
          <div>
            <button
              onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
              className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary"
            >
              Resources
              <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobileResourcesOpen ? "rotate-180" : ""}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-200 ${mobileResourcesOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
              <div className="ml-3 border-l border-border pl-3 pt-1">
                {resourcesLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors hover:bg-secondary ${isActive(link.href) ? "text-primary font-medium" : "text-muted-foreground"
                        }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Icon className="h-4 w-4" />
                      {link.label}
                    </Link>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Log in</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
