import Link from "next/link"
import { GraduationCap } from "lucide-react"

const footerLinks = {
  Product: [
    { label: "Modules", href: "/modules" },
    { label: "Road Map", href: "/roadmap" },
    { label: "Pricing", href: "/pricing" },
    // { label: "Testimonials", href: "/testimonials" },
    // { label: "Changelog", href: "/changelog" },
  ],
  Resources: [
    { label: "Documentation", href: "/documentation" },
    // { label: "API Reference", href: "/resources/api" },
    { label: "Guides", href: "/guides" },
    { label: "Webinars", href: "/webinars" },
    { label: "Blog", href: "/resources/blog" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    // { label: "Press", href: "/press" },
    // { label: "Partners", href: "/partners" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Security", href: "/security" },
    { label: "Compliance", href: "/compliance" },
    { label: "GDPR", href: "/gdpr" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold text-foreground">schoolPilot</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The complete platform to manage your school. Empowering educators
              and administrators worldwide.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-foreground">{category}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} schoolPilot. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
