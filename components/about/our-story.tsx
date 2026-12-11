
const timeline = [
  {
    year: "February 2024",
    title: "The Beginning",
    description:
      "Martin Nwatu Chukwuemeka began building a school management solution driven by a vision to make school administration easier, smarter, and more efficient. The goal was simple: create a platform that helps schools manage their day-to-day activities with less stress and greater organization.",
  },
  {
    year: "2024",
    title: "Building the Vision",
    description:
      "Development began with a focus on understanding the everyday challenges schools face. From administrative tasks to academic management, every step was guided by the goal of creating a practical solution that addresses the real needs of schools.",
  },
  {
    year: "2025",
    title: "Growing the Platform",
    description:
      "Continued development, improvements, and refinements transformed the initial idea into a comprehensive school management application. The focus remained on building a reliable, user-friendly platform that brings essential school activities together in one place.",
  },
  {
    year: "2026",
    title: "MVP Ready",
    description:
      "After months of dedication and development, the first version of the platform is ready. We are preparing for deployment and looking forward to introducing the application to schools and gathering valuable feedback.",
  },
  {
    year: "Coming Soon",
    title: "A New Chapter Begins",
    description:
      "The journey is just getting started. Our ambition is to grow into a trusted school management platform, continuously introducing innovative features and empowering schools to operate more efficiently.",
  },
  {
    year: "The Future",
    title: "Transforming School Management",
    description:
      "We envision a future where managing a school is simpler, more connected, and more productive. We are committed to building technology that makes a meaningful difference in the lives of school owners, administrators, teachers, parents, and students.",
  },
]


export function OurStory() {
  return (
    <section className="border-y border-border bg-secondary/30 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Our Journey
          </h2>
          <p className="mt-4 text-muted-foreground">
            From a Lagos startup to the leading school management platform across Nigeria
          </p>
        </div>

        <div className="relative mt-16">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 hidden h-full w-px bg-border md:left-1/2 md:block" />

          <div className="space-y-8 md:space-y-12">
            {timeline.map((item, index) => (
              <div
                key={item.year}
                className={`relative flex flex-col gap-4 md:flex-row md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                  <div
                    className={`rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50 ${
                      index % 2 === 0 ? "md:ml-auto" : ""
                    } md:max-w-md`}
                  >
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                      {item.year}
                    </span>
                    <h3 className="mt-3 text-xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-8 top-6 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-background bg-primary md:left-1/2 md:block" />

                {/* Spacer for alignment */}
                <div className="hidden flex-1 md:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
