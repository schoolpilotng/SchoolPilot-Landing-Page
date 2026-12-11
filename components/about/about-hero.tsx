// import { GraduationCap, Users, Globe, Award } from "lucide-react"

// const stats = [
//   { value: "1,500+", label: "Nigerian Schools", icon: GraduationCap },
//   { value: "400K+", label: "Students Managed", icon: Users },
//   { value: "36", label: "States + FCT", icon: Globe },
//   { value: "99.9%", label: "Uptime", icon: Award },
// ]

// export function AboutHero() {
//   return (
//     <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
//       {/* Background decoration */}
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         <div className="absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
//       </div>

//       <div className="relative mx-auto max-w-7xl px-6">
//         <div className="mx-auto max-w-3xl text-center">
//           <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
//             <span className="text-sm font-medium text-primary">About schoolPilot</span>
//           </div>

//           <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
//             Transforming Nigerian Education,{" "}
//             <span className="text-primary">One School at a Time</span>
//           </h1>

//           <p className="mt-6 text-pretty text-lg text-muted-foreground md:text-xl">
//             Built in Lagos for Nigerian schools. We believe every school—from Sokoto 
//             to Port Harcourt—deserves access to world-class management tools that 
//             understand our unique educational context.
//           </p>
//         </div>

//         {/* Stats */}
//         <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           {stats.map((stat) => (
//             <div
//               key={stat.label}
//               className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
//             >
//               <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
//                 <stat.icon className="h-6 w-6 text-primary" />
//               </div>
//               <p className="text-3xl font-bold text-foreground">{stat.value}</p>
//               <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }




import { GraduationCap, Users, Globe, Lightbulb } from "lucide-react"

const highlights = [
  {
    title: "Built for Schools",
    description: "Designed to simplify everyday school operations.",
    icon: GraduationCap,
  },
  {
    title: "People-Focused",
    description: "Created with the needs of school owners, teachers, parents, and students in mind.",
    icon: Users,
  },
  {
    title: "Made for Our Environment",
    description: "Developed with an understanding of the Nigerian educational system.",
    icon: Globe,
  },
  {
    title: "Driven by Innovation",
    description: "Continuously evolving to make school management smarter and easier.",
    icon: Lightbulb,
  },
]

export function AboutHero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <span className="text-sm font-medium text-primary">
              About schoolPilot
            </span>
          </div>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Making School Management{" "}
            <span className="text-primary">
              Simpler and Smarter
            </span>
          </h1>

          <p className="mt-6 text-pretty text-lg text-muted-foreground md:text-xl">
            schoolPilot is a school management solution built to help
            schools simplify their daily operations, stay organized,
            and manage their academic and administrative activities
            more efficiently. Our vision is to make school management
            easier through technology, one school at a time.
          </p>
        </div>

        {/* Platform highlights */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <item.icon className="h-6 w-6 text-primary" />
              </div>

              <h3 className="text-lg font-semibold text-foreground">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
