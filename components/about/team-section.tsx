// import { Linkedin, Twitter } from "lucide-react"
// import Link from "next/link"

// const team = [
//   {
//     name: "Oluwaseun Adeyemi",
//     role: "Co-Founder & CEO",
//     bio: "Former school proprietor with 12 years in Nigerian education. Left his successful school group to solve admin challenges for all schools.",
//     image: "/team/seun-adeyemi.jpg",
//     linkedin: "#",
//     twitter: "#",
//   },
//   {
//     name: "Chidinma Okafor",
//     role: "Co-Founder & CTO",
//     bio: "Ex-Andela engineer who returned from Silicon Valley to build for Africa. Believes Nigerian schools deserve world-class software.",
//     image: "/team/chidinma-okafor.jpg",
//     linkedin: "#",
//     twitter: "#",
//   },
//   {
//     name: "Ibrahim Yusuf",
//     role: "VP of Product",
//     bio: "Product leader who built EdTech solutions across Africa. Understands the unique needs of Nigerian schools from primary to secondary.",
//     image: "/team/ibrahim-yusuf.jpg",
//     linkedin: "#",
//     twitter: "#",
//   },
//   {
//     name: "Ngozi Eze",
//     role: "VP of Customer Success",
//     bio: "Former Head of Schools at a major Lagos group. Ensures every school gets the support they need to succeed with schoolPilot.",
//     image: "/team/ngozi-eze.jpg",
//     linkedin: "#",
//     twitter: "#",
//   },
// ]

// export function TeamSection() {
//   return (
//     <section className="border-y border-border bg-secondary/30 py-20 md:py-28">
//       <div className="mx-auto max-w-7xl px-6">
//         <div className="mx-auto max-w-2xl text-center">
//           <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
//             Meet Our Leadership
//           </h2>
//           <p className="mt-4 text-muted-foreground">
//             A proudly Nigerian team of educators, engineers, and innovators building for our schools
//           </p>
//         </div>

//         <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//           {team.map((member) => (
//             <div
//               key={member.name}
//               className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/50"
//             >
//               {/* Avatar placeholder */}
//               <div className="aspect-square bg-secondary">
//                 <div className="flex h-full w-full items-center justify-center bg-primary/10">
//                   <span className="text-4xl font-bold text-primary/40">
//                     {member.name.split(" ").map((n) => n[0]).join("")}
//                   </span>
//                 </div>
//               </div>

//               <div className="p-6">
//                 <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
//                 <p className="text-sm font-medium text-primary">{member.role}</p>
//                 <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
//                   {member.bio}
//                 </p>

//                 <div className="mt-4 flex items-center gap-3">
//                   <Link
//                     href={member.linkedin}
//                     className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
//                     aria-label={`${member.name}'s LinkedIn`}
//                   >
//                     <Linkedin className="h-4 w-4" />
//                   </Link>
//                   <Link
//                     href={member.twitter}
//                     className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
//                     aria-label={`${member.name}'s Twitter`}
//                   >
//                     <Twitter className="h-4 w-4" />
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Join the team CTA */}
//         <div className="mt-16 rounded-2xl border border-border bg-card p-8 text-center md:p-12">
//           <h3 className="text-2xl font-bold text-foreground">Join Our Team</h3>
//           <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
//             We&apos;re always looking for passionate people who want to make a difference 
//             in education. Check out our open positions.
//           </p>
//           <Link
//             href="/careers"
//             className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
//           >
//             View Open Positions
//           </Link>
//         </div>
//       </div>
//     </section>
//   )
// }





import { Linkedin, Twitter, Facebook, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const founder = {
  name: "Martin Nwatu Chukwuemeka",
  role: "Founder & Developer",
  bio: "The visionary behind this platform. I started building this solution in February 2024 with a mission to make school management simpler, smarter, and more efficient. From the initial idea to developing the application, I've been committed to creating technology that helps schools manage their everyday activities and focus more on what matters most: education.",
  linkedin: "https://www.linkedin.com/in/martin-nwatu/?lipi=urn%3Ali%3Apage%3Ap_mwlite_profile_view_base%3BbuBR5tnyRaeGVntaQaH1mg%3D%3D", // Add your LinkedIn URL
  facebook: "https://www.facebook.com/profile.php?id=100082060447972",  // Add your Twitter/X URL
}

export function TeamSection() {
  return (
    <section className="border-y border-border bg-secondary/30 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Meet the Founder
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every great idea starts with someone willing to take the first step.
            Meet the person behind our vision for better school management.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <div className="overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/50">
            <div className="grid md:grid-cols-2">

              <div className="relative aspect-square overflow-hidden bg-secondary">
                <Image
                  src="/images/MartinNwatu.jpeg"
                  alt="Martin Nwatu Chukwuemeka - Founder of schoolPilot"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="flex flex-col justify-center p-8 md:p-10">
                <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                  The Founder
                </p>

                <h3 className="mt-3 text-2xl font-bold text-foreground">
                  {founder.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-primary">
                  {founder.role}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {founder.bio}
                </p>

                {/* Social links */}
                <div className="mt-6 flex items-center gap-3">
                  <Link
                    href={founder.linkedin}
                    aria-label="LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Linkedin className="h-5 w-5" />
                  </Link>

                  <Link
                    href={founder.facebook}
                    aria-label="Facebook"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <Facebook className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Future growth CTA */}
        <div className="mt-16 rounded-2xl border border-border bg-card p-8 text-center md:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Users className="h-6 w-6 text-primary" />
          </div>

          <h3 className="mt-5 text-2xl font-bold text-foreground">
            Growing Towards a Bigger Vision
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            We're at the beginning of an exciting journey. As the platform
            grows, we look forward to welcoming talented and passionate
            people who share our vision of transforming school management.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get in Touch
          </Link>
        </div>

      </div>
    </section>
  )
}
