import { Target, Eye, Rocket } from "lucide-react"

export function MissionVision() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Mission */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 lg:p-10">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
            <div className="relative">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Target className="h-7 w-7" />
              </div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To empower every Nigerian school—from village primary schools to urban 
                secondary institutions—with world-class management technology that works 
                in our unique context, enabling educators to focus on what matters 
                most: nurturing the next generation of Nigerian leaders.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Simplify school administration across Nigeria</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Bridge communication between schools and parents</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Improve WAEC/NECO outcomes through data</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Vision */}
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 lg:p-10">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
            <div className="relative">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Eye className="h-7 w-7" />
              </div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                A Nigeria where every school—whether in Lagos, Kano, or a rural 
                community—operates with the efficiency of the best institutions globally. 
                Where every parent stays connected to their child&apos;s education, and 
                every student reaches their full potential.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Educational excellence across all 36 states</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Technology that works offline and online</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-sm text-muted-foreground">Connected school communities nationwide</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Purpose */}
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-primary/5 p-8 lg:p-10">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-primary/20 blur-2xl" />
            <div className="relative">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Rocket className="h-7 w-7" />
              </div>
              <h2 className="mb-4 text-2xl font-bold text-foreground">Our Purpose</h2>
              <p className="text-muted-foreground leading-relaxed">
                We exist to transform education in Nigeria by building technology that 
                serves our educators, engages Nigerian families, and ultimately creates 
                better outcomes for the over 40 million students in our schools.
              </p>
              <div className="mt-6 rounded-xl border border-primary/20 bg-background/50 p-4">
                <p className="text-sm font-medium text-foreground">
                  &ldquo;Education is the most powerful weapon which you can use to change the world.&rdquo;
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  — Nelson Mandela
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
