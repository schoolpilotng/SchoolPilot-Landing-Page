// "use client"

// import { useState } from "react"
// import Link from "next/link"
// import { Button } from "@/components/ui/button"
// import { cn } from "@/lib/utils"
// import { Check, X, HelpCircle, Users } from "lucide-react"

// type BillingPeriod = "term" | "month" | "year"

// const plans = [
//   {
//     name: "Basic",
//     description: "Perfect for small schools just getting started with digital management.",
//     studentLimit: "Up to 100 students",
//     unlimited: false,
//     pricing: {
//       term: 0,
//       month: 0,
//       year: 0,
//     },
//     features: [
//       "Student records management",
//       "Basic attendance tracking",
//       "Simple report cards",
//       "Email support",
//       "1 admin account",
//       "Basic analytics",
//     ],
//     notIncluded: [
//       "SMS/WhatsApp notifications",
//       "Finance module",
//       "API access",
//       "Custom branding",
//     ],
//     popular: false,
//     cta: "Get Started Free",
//   },
//   {
//     name: "Standard",
//     description: "For growing schools that need more features and flexibility.",
//     studentLimit: "Unlimited students",
//     unlimited: true,
//     pricing: {
//       term: 500,
//       month: 150,
//       year: 1500,
//     },
//     features: [
//       "Everything in Basic",
//       "Unlimited students",
//       "SMS & WhatsApp notifications",
//       "Full attendance system",
//       "Timetable management",
//       "5 admin accounts",
//       "Continuous assessment tracking",
//       "Phone & email support",
//     ],
//     notIncluded: [
//       "Finance module",
//       "API access",
//       "Custom branding",
//     ],
//     popular: false,
//     cta: "Start Free Trial",
//   },
//   {
//     name: "Advanced",
//     description: "For established schools with multiple arms or complex needs.",
//     studentLimit: "Unlimited students",
//     unlimited: true,
//     pricing: {
//       term: 750,
//       month: 225,
//       year: 2250,
//     },
//     features: [
//       "Everything in Standard",
//       "Finance & fee management",
//       "WAEC/NECO tracking",
//       "Advanced analytics",
//       "Unlimited admin accounts",
//       "Document management",
//       "Parent portal",
//       "Priority support",
//     ],
//     notIncluded: [
//       "API access",
//       "Custom branding",
//     ],
//     popular: true,
//     cta: "Start Free Trial",
//   },
//   {
//     name: "Premium",
//     description: "For large schools, groups of schools, or institutions needing full customisation.",
//     studentLimit: "Unlimited students",
//     unlimited: true,
//     pricing: {
//       term: 1000,
//       month: 300,
//       year: 3000,
//     },
//     features: [
//       "Everything in Advanced",
//       "API access",
//       "Custom branding & white-label",
//       "Multi-branch management",
//       "Custom integrations",
//       "Dedicated account manager",
//       "On-site training",
//       "SLA guarantee",
//     ],
//     notIncluded: [],
//     popular: false,
//     cta: "Start Free Trial",
//   },
// ]

// const featureComparison = [
//   { name: "Student limit", basic: "100", standard: "Unlimited", advanced: "Unlimited", premium: "Unlimited" },
//   { name: "Admin accounts", basic: "1", standard: "5", advanced: "Unlimited", premium: "Unlimited" },
//   { name: "Student Management", basic: true, standard: true, advanced: true, premium: true },
//   { name: "Attendance Tracking", basic: true, standard: true, advanced: true, premium: true },
//   { name: "Report Cards", basic: true, standard: true, advanced: true, premium: true },
//   { name: "Timetable Management", basic: false, standard: true, advanced: true, premium: true },
//   { name: "SMS/WhatsApp Notifications", basic: false, standard: true, advanced: true, premium: true },
//   { name: "Continuous Assessment", basic: false, standard: true, advanced: true, premium: true },
//   { name: "Finance & Fee Management", basic: false, standard: false, advanced: true, premium: true },
//   { name: "WAEC/NECO Tracking", basic: false, standard: false, advanced: true, premium: true },
//   { name: "Parent Portal", basic: false, standard: false, advanced: true, premium: true },
//   { name: "Advanced Analytics", basic: false, standard: false, advanced: true, premium: true },
//   { name: "Document Management", basic: false, standard: false, advanced: true, premium: true },
//   { name: "API Access", basic: false, standard: false, advanced: false, premium: true },
//   { name: "Custom Branding", basic: false, standard: false, advanced: false, premium: true },
//   { name: "Multi-branch Management", basic: false, standard: false, advanced: false, premium: true },
//   { name: "Dedicated Account Manager", basic: false, standard: false, advanced: false, premium: true },
//   { name: "On-site Training", basic: false, standard: false, advanced: false, premium: true },
// ]

// const faqs = [
//   {
//     question: "How is pricing calculated?",
//     answer: "Pricing is based on the number of active students in your school. You pay per student based on your chosen plan and billing period. The Basic plan is free for schools with up to 100 students.",
//   },
//   {
//     question: "What counts as a term?",
//     answer: "A term follows the Nigerian academic calendar - First Term (September-December), Second Term (January-March), and Third Term (April-July). You can choose to pay per term, monthly, or annually.",
//   },
//   {
//     question: "Can I upgrade or downgrade anytime?",
//     answer: "Yes, you can change your plan at any time. When upgrading, you get immediate access to new features. When downgrading, changes take effect at the next billing cycle.",
//   },
//   {
//     question: "Do you offer discounts for government schools?",
//     answer: "Yes, we offer special pricing for public and government-owned schools. Contact our sales team to learn more about our education sector programme.",
//   },
//   {
//     question: "What payment methods do you accept?",
//     answer: "We accept bank transfers, Paystack, Flutterwave, and all major debit cards (Verve, Mastercard, Visa). Annual subscribers can also pay by invoice or cheque.",
//   },
//   {
//     question: "Is there a setup fee?",
//     answer: "No, there are no setup fees for any of our plans. Our Lagos-based team provides complimentary onboarding and training sessions for all paying customers.",
//   },
// ]

// const billingLabels: Record<BillingPeriod, { label: string; discount: string | null }> = {
//   term: { label: "Per Term", discount: null },
//   month: { label: "Monthly", discount: null },
//   year: { label: "Yearly", discount: "Save up to 17%" },
// }

// export function PricingPageContent() {
//   const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("term")
//   const [studentCount, setStudentCount] = useState(200)

//   const calculatePrice = (plan: typeof plans[0]) => {
//     if (plan.pricing[billingPeriod] === 0) return 0
//     return plan.pricing[billingPeriod] * studentCount
//   }

//   return (
//     <>
//       {/* Hero Section */}
//       <section className="border-b border-border py-20 md:py-28">
//         <div className="mx-auto max-w-7xl px-6">
//           <div className="text-center">
//             <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
//               Simple, transparent{" "}
//               <span className="text-primary">pricing</span>
//             </h1>
//             <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
//               Pay per student, per term. Choose the plan that fits your school. 
//               All paid plans include a 30-day free trial.
//             </p>

//             {/* Billing toggle */}
//             <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-border bg-secondary p-1">
//               {(Object.keys(billingLabels) as BillingPeriod[]).map((period) => (
//                 <button
//                   key={period}
//                   onClick={() => setBillingPeriod(period)}
//                   className={cn(
//                     "rounded-full px-4 py-2 text-sm font-medium transition-colors md:px-6",
//                     billingPeriod === period
//                       ? "bg-background text-foreground shadow-sm"
//                       : "text-muted-foreground hover:text-foreground"
//                   )}
//                 >
//                   {billingLabels[period].label}
//                   {billingLabels[period].discount && (
//                     <span className="ml-1 hidden text-primary sm:inline">
//                       ({billingLabels[period].discount})
//                     </span>
//                   )}
//                 </button>
//               ))}
//             </div>

//             {/* Student count slider */}
//             <div className="mx-auto mt-8 max-w-md rounded-xl border border-border bg-card p-6">
//               <div className="flex items-center justify-between">
//                 <label className="flex items-center gap-2 text-sm font-medium text-foreground">
//                   <Users className="h-4 w-4 text-primary" />
//                   Number of students
//                 </label>
//                 <span className="text-2xl font-bold text-primary">{studentCount.toLocaleString()}</span>
//               </div>
//               <input
//                 type="range"
//                 min="50"
//                 max="2000"
//                 step="50"
//                 value={studentCount}
//                 onChange={(e) => setStudentCount(Number(e.target.value))}
//                 className="mt-4 w-full accent-primary"
//               />
//               <div className="mt-2 flex justify-between text-xs text-muted-foreground">
//                 <span>50</span>
//                 <span>500</span>
//                 <span>1,000</span>
//                 <span>1,500</span>
//                 <span>2,000</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Pricing Cards */}
//       <section className="py-20 md:py-28">
//         <div className="mx-auto max-w-7xl px-6">
//           <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
//             {plans.map((plan) => (
//               <div
//                 key={plan.name}
//                 className={cn(
//                   "relative flex flex-col rounded-2xl border p-6",
//                   plan.popular
//                     ? "border-primary bg-card shadow-lg shadow-primary/10"
//                     : "border-border bg-card"
//                 )}
//               >
//                 {plan.popular && (
//                   <div className="absolute -top-3 left-1/2 -translate-x-1/2">
//                     <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
//                       Most Popular
//                     </span>
//                   </div>
//                 )}

//                 <div>
//                   <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
//                   <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
//                 </div>

//                 <div className="mt-6">
//                   {plan.pricing[billingPeriod] === 0 ? (
//                     <div>
//                       <span className="text-4xl font-bold text-foreground">Free</span>
//                       <p className="mt-1 text-sm text-muted-foreground">
//                         {plan.studentLimit}
//                       </p>
//                     </div>
//                   ) : (
//                     <div>
//                       <div className="flex items-baseline gap-1">
//                         <span className="text-3xl font-bold text-foreground">
//                           {"\u20A6"}{plan.pricing[billingPeriod].toLocaleString()}
//                         </span>
//                         <span className="text-sm text-muted-foreground">
//                           /student/{billingPeriod === "term" ? "term" : billingPeriod === "month" ? "month" : "year"}
//                         </span>
//                       </div>
//                       <p className="mt-2 text-sm text-muted-foreground">
//                         Est. total: <span className="font-semibold text-foreground">{"\u20A6"}{calculatePrice(plan).toLocaleString()}</span>
//                         <span className="text-xs"> for {studentCount} students</span>
//                       </p>
//                     </div>
//                   )}
//                 </div>

//                 <ul className="mt-6 flex-1 space-y-3">
//                   {plan.features.map((feature) => (
//                     <li key={feature} className="flex items-start gap-3 text-sm">
//                       <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
//                       <span className="text-muted-foreground">{feature}</span>
//                     </li>
//                   ))}
//                   {plan.notIncluded.map((feature) => (
//                     <li key={feature} className="flex items-start gap-3 text-sm">
//                       <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/40" />
//                       <span className="text-muted-foreground/60">{feature}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 <Button
//                   className="mt-6 w-full"
//                   variant={plan.popular ? "default" : "outline"}
//                   asChild
//                 >
//                   <Link href="/signup">
//                     {plan.cta}
//                   </Link>
//                 </Button>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Feature Comparison */}
//       <section className="border-t border-border bg-card py-20 md:py-28">
//         <div className="mx-auto max-w-7xl px-6">
//           <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl">
//             Compare all features
//           </h2>
//           <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
//             See exactly what each plan includes to find the best fit for your school.
//           </p>

//           <div className="mt-12 overflow-x-auto">
//             <table className="w-full min-w-[800px]">
//               <thead>
//                 <tr className="border-b border-border">
//                   <th className="pb-4 text-left text-sm font-medium text-muted-foreground">Feature</th>
//                   <th className="pb-4 text-center text-sm font-medium text-foreground">Basic</th>
//                   <th className="pb-4 text-center text-sm font-medium text-foreground">Standard</th>
//                   <th className="pb-4 text-center text-sm font-medium text-primary">Advanced</th>
//                   <th className="pb-4 text-center text-sm font-medium text-foreground">Premium</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {featureComparison.map((feature) => (
//                   <tr key={feature.name} className="border-b border-border">
//                     <td className="py-4 text-sm text-foreground">{feature.name}</td>
//                     {["basic", "standard", "advanced", "premium"].map((planKey) => {
//                       const value = feature[planKey as keyof typeof feature]
//                       return (
//                         <td key={planKey} className="py-4 text-center">
//                           {typeof value === "boolean" ? (
//                             value ? (
//                               <Check className="mx-auto h-5 w-5 text-primary" />
//                             ) : (
//                               <X className="mx-auto h-5 w-5 text-muted-foreground/40" />
//                             )
//                           ) : (
//                             <span className="text-sm text-muted-foreground">{value}</span>
//                           )}
//                         </td>
//                       )
//                     })}
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </section>

//       {/* FAQ Section */}
//       <section className="py-20 md:py-28">
//         <div className="mx-auto max-w-4xl px-6">
//           <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl">
//             Frequently asked questions
//           </h2>
//           <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
//             {"Can't find what you're looking for? Contact our support team."}
//           </p>

//           <div className="mt-12 space-y-6">
//             {faqs.map((faq) => (
//               <div
//                 key={faq.question}
//                 className="rounded-xl border border-border bg-card p-6"
//               >
//                 <h3 className="flex items-center gap-2 text-lg font-medium text-foreground">
//                   <HelpCircle className="h-5 w-5 text-primary" />
//                   {faq.question}
//                 </h3>
//                 <p className="mt-3 text-muted-foreground">{faq.answer}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="border-t border-border bg-card py-20">
//         <div className="mx-auto max-w-4xl px-6 text-center">
//           <h2 className="text-3xl font-bold text-foreground md:text-4xl">
//             Ready to get started?
//           </h2>
//           <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
//             Start with our free Basic plan or try any paid plan free for 30 days.
//           </p>
//           <div className="mt-8 flex flex-wrap justify-center gap-4">
//             <Button size="lg" asChild>
//               <Link href="/signup">Get Started Free</Link>
//             </Button>
//             <Button size="lg" variant="outline" asChild>
//               <Link href="/contact">Contact Sales</Link>
//             </Button>
//           </div>
//         </div>
//       </section>
//     </>
//   )
// }





import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Check,
  Clock,
  GraduationCap,
  Users,
  FileText,
  ClipboardCheck,
  MessageSquare,
  Sparkles,
  HelpCircle,
} from "lucide-react"

const features = [
  {
    name: "Results Management",
    description:
      "Prepare result broadsheets, preview result cards, and publish students' results for parents to access.",
    icon: FileText,
  },
  {
    name: "Attendance Management",
    description:
      "Mark and manage student attendance while keeping accurate school attendance records.",
    icon: ClipboardCheck,
  },
  {
    name: "Communication System",
    description:
      "Enable communication between teachers and between parents and their children's teachers.",
    icon: MessageSquare,
  },
  {
    name: "Parent Portal",
    description:
      "Give parents a dedicated space to access their children's published academic results.",
    icon: Users,
  },
  {
    name: "Student & User Management",
    description:
      "Create classes, register students, manage users, and keep school information organized.",
    icon: GraduationCap,
  },
]

const faqs = [
  {
    question: "When will schoolPilot be available?",
    answer:
      "Our MVP is ready and we are preparing for its initial deployment. We look forward to making schoolPilot available to schools soon.",
  },
  {
    question: "How much will schoolPilot cost?",
    answer:
      "We are still working on our pricing structure. Our goal is to make schoolPilot affordable and accessible to schools of different sizes.",
  },
  {
    question: "Can my school get early access?",
    answer:
      "Yes! Schools interested in being part of our initial rollout can contact us to express their interest and learn more about early access opportunities.",
  },
  {
    question: "What features will be available at launch?",
    answer:
      "Our initial version focuses on student management, results management, attendance tracking, communication, and a parent portal for accessing published results.",
  },
  {
    question: "Will more features be added?",
    answer:
      "Absolutely. schoolPilot is being developed with a long-term vision. We plan to continuously improve the platform and introduce more tools based on the needs and feedback of schools.",
  },
]

export function PricingPageContent() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                Preparing for Launch
              </span>
            </div>

            <h1 className="text-balance text-4xl font-bold text-foreground md:text-6xl">
              Better School Management,{" "}
              <span className="text-primary">
                Within Reach
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We're building schoolPilot to make everyday school
              management simpler, smarter, and more organized.
              Our journey is just beginning, and we'd love your
              school to be part of it.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Join Early Access
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button size="lg" variant="outline" asChild>
                <Link href="/modules">
                  Explore Our Features
                </Link>
              </Button>
            </div>

            <p className="mt-5 text-sm text-muted-foreground">
              No payment required to express your interest.
            </p>
          </div>
        </div>
      </section>

      {/* Current MVP Features */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Our Initial Offering
            </span>

            <h2 className="mt-3 text-3xl font-bold text-foreground md:text-4xl">
              Everything Starts with the Essentials
            </h2>

            <p className="mt-4 text-muted-foreground">
              Our first release focuses on the essential tools
              schools need to organize their daily activities.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.name}
                  className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>

                  <h3 className="text-lg font-semibold text-foreground">
                    {feature.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm text-primary">
                    <Check className="h-4 w-4" />
                    <span>Part of our initial release</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Early Access */}
      <section className="border-y border-border bg-secondary/30 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-2xl border border-border bg-card p-8 text-center md:p-14">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
              <Sparkles className="h-7 w-7 text-primary" />
            </div>

            <h2 className="mt-6 text-3xl font-bold text-foreground md:text-4xl">
              Be Among the First Schools to Experience schoolPilot
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              We're preparing to introduce schoolPilot to schools.
              If you're a school owner, administrator, or educator
              interested in simplifying school management, we'd
              love to hear from you.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Express Your Interest
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing Philosophy */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <GraduationCap className="h-7 w-7 text-primary" />
          </div>

          <h2 className="mt-6 text-3xl font-bold text-foreground md:text-4xl">
            Affordable Solutions for Every School
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            We believe access to effective school management
            technology shouldn't be limited by the size of a school
            or its resources. As schoolPilot grows, our pricing
            approach will focus on affordability, flexibility,
            and value for schools.
          </p>

          <p className="mt-4 text-sm text-muted-foreground">
            Our official pricing plans will be announced closer
            to launch.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-border bg-card py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">

          <h2 className="text-center text-3xl font-bold text-foreground md:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Here are some answers to questions you may have
            about schoolPilot.
          </p>

          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-border bg-background p-6"
              >
                <h3 className="flex items-center gap-2 text-lg font-medium text-foreground">
                  <HelpCircle className="h-5 w-5 shrink-0 text-primary" />
                  {faq.question}
                </h3>

                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">

          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Let's Build Better Schools Together
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Be part of the schoolPilot journey. Connect with us
            and discover how we're working to simplify school management.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/contact">
                Contact Us
              </Link>
            </Button>

            <Button size="lg" variant="outline" asChild>
              <Link href="/about">
                About schoolPilot
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
