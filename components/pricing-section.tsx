"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    description: "Perfect for small schools getting started",
    monthlyPrice: 299,
    yearlyPrice: 249,
    features: [
      "Up to 500 students",
      "5 admin accounts",
      "Core modules included",
      "Email support",
      "Basic analytics",
      "Mobile app access",
    ],
    popular: false,
  },
  {
    name: "Professional",
    description: "For growing schools with advanced needs",
    monthlyPrice: 599,
    yearlyPrice: 499,
    features: [
      "Up to 2,000 students",
      "Unlimited admin accounts",
      "All modules included",
      "Priority support",
      "Advanced analytics",
      "Custom integrations",
      "API access",
      "Training sessions",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For large institutions and districts",
    monthlyPrice: null,
    yearlyPrice: null,
    features: [
      "Unlimited students",
      "Dedicated account manager",
      "Custom development",
      "24/7 phone support",
      "On-premise option",
      "SLA guarantee",
      "White-label options",
      "District-wide deployment",
    ],
    popular: false,
  },
]

export function PricingSection() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("yearly")

  return (
    <section id="pricing" className="py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-5xl">
            Simple, transparent <span className="text-primary">pricing</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Choose the plan that fits your school. All plans include a 30-day
            free trial with no credit card required.
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center gap-4 rounded-full border border-border bg-secondary p-1">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                billingPeriod === "monthly"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                billingPeriod === "yearly"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Yearly <span className="text-primary">(-17%)</span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-2xl border p-8",
                plan.popular
                  ? "border-primary bg-card shadow-lg shadow-primary/10"
                  : "border-border bg-card"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mt-6">
                {plan.monthlyPrice ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-foreground">
                      ${billingPeriod === "monthly" ? plan.monthlyPrice : plan.yearlyPrice}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                ) : (
                  <div className="text-4xl font-bold text-foreground">Custom</div>
                )}
                {billingPeriod === "yearly" && plan.yearlyPrice && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    Billed annually (${plan.yearlyPrice * 12}/year)
                  </p>
                )}
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className="mt-8 w-full"
                variant={plan.popular ? "default" : "outline"}
              >
                {plan.monthlyPrice ? "Start Free Trial" : "Contact Sales"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
