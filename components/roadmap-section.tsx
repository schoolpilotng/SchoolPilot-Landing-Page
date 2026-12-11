import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const integrations = [
  {
    name: "Google Workspace",
    description: "Sync with Google Classroom, Drive, and Calendar",
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
    ),
  },
  {
    name: "Microsoft 365",
    description: "Connect with Teams, Outlook, and OneDrive",
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <path fill="#F25022" d="M1 1h10v10H1z" />
        <path fill="#7FBA00" d="M13 1h10v10H13z" />
        <path fill="#00A4EF" d="M1 13h10v10H1z" />
        <path fill="#FFB900" d="M13 13h10v10H13z" />
      </svg>
    ),
  },
  {
    name: "Zoom",
    description: "Virtual classrooms and meetings integration",
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <path fill="#2D8CFF" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.5 14.5l-3-2.25v2.25c0 .41-.34.75-.75.75h-5.5c-.41 0-.75-.34-.75-.75v-5.5c0-.41.34-.75.75-.75h5.5c.41 0 .75.34.75.75v2.25l3-2.25c.31-.23.75-.01.75.38v5.54c0 .39-.44.61-.75.38z" />
      </svg>
    ),
  },
  {
    name: "Stripe",
    description: "Secure payment processing for fees",
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <path fill="#635BFF" d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" />
      </svg>
    ),
  },
  {
    name: "Canvas LMS",
    description: "Learning management system integration",
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <circle fill="#E03E2D" cx="12" cy="12" r="10" />
        <path fill="#fff" d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
      </svg>
    ),
  },
  {
    name: "Clever",
    description: "Single sign-on for educational apps",
    logo: (
      <svg viewBox="0 0 24 24" className="h-8 w-8">
        <path fill="#436DF2" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
]

export function IntegrationsSection() {
  return (
    <section id="integrations" className="border-t border-border bg-card py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-bold text-foreground md:text-5xl">
              Works with tools{" "}
              <span className="text-primary">you already use</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              schoolPilot integrates seamlessly with your favorite educational
              tools and services. No more switching between apps.
            </p>
            <Button className="mt-8 gap-2">
              View All Integrations
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {integrations.map((integration) => (
              <div
                key={integration.name}
                className="group flex items-start gap-4 rounded-xl border border-border bg-background p-5 transition-colors hover:border-primary/50"
              >
                <div className="shrink-0">{integration.logo}</div>
                <div>
                  <h3 className="font-semibold text-foreground">{integration.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {integration.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
