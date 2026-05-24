"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Check, Zap, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PLANS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const plansArray = [
  { key: "FREE", ...PLANS.FREE },
  { key: "STARTER", ...PLANS.STARTER },
  { key: "PRO", ...PLANS.PRO },
  { key: "BUSINESS", ...PLANS.BUSINESS },
];

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none opacity-50" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-primary-light mb-4">
            Simple Pricing
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-text-primary mb-6">
            Choose Your{" "}
            <span className="text-gradient-primary">Growth Plan</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-xl mx-auto mb-8">
            Start free, upgrade when you're ready. All plans include AI-powered clipping.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 glass rounded-xl p-1.5">
            <button
              id="pricing-monthly-btn"
              onClick={() => setIsYearly(false)}
              className={cn(
                "px-5 py-2 rounded-lg text-sm font-medium transition-all",
                !isYearly
                  ? "bg-primary text-white shadow-glow-sm"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              Monthly
            </button>
            <button
              id="pricing-yearly-btn"
              onClick={() => setIsYearly(true)}
              className={cn(
                "px-5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2",
                isYearly
                  ? "bg-primary text-white shadow-glow-sm"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              Yearly
              <span className="text-xs bg-success/20 text-success px-1.5 py-0.5 rounded-md">Save 20%</span>
            </button>
          </div>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plansArray.map((plan, i) => {
            const isPopular = (plan as any).popular === true;
            const price = isYearly
              ? Math.round(plan.yearlyPrice / 12)
              : plan.monthlyPrice;

            return (
              <motion.div
                key={plan.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={cn(
                  "relative rounded-2xl p-6 flex flex-col",
                  isPopular
                    ? "border-animated glass-strong"
                    : "glass"
                )}
                style={{ transform: isPopular ? "scale(1.03)" : "scale(1)" }}
              >
                {/* Popular badge */}
                {isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-primary-light text-white text-xs font-bold px-3 py-1 rounded-full shadow-glow-sm">
                      <Star className="w-3 h-3 fill-white" />
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Plan name */}
                <h3 className="text-lg font-bold text-text-primary mb-2">{plan.name}</h3>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-extrabold text-text-primary">
                      ${price}
                    </span>
                    <span className="text-text-muted text-sm mb-1.5">/mo</span>
                  </div>
                  {isYearly && plan.yearlyPrice > 0 && (
                    <div className="text-xs text-text-muted mt-1">
                      Billed ${plan.yearlyPrice}/year
                    </div>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check className={cn("w-4 h-4 mt-0.5 flex-shrink-0", isPopular ? "text-primary-light" : "text-success")} />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={plan.monthlyPrice === 0 ? "/sign-up" : `/sign-up?plan=${plan.key.toLowerCase()}&billing=${isYearly ? "yearly" : "monthly"}`}
                  id={`pricing-cta-${plan.key.toLowerCase()}`}
                >
                  <Button
                    variant={isPopular ? "primary" : "secondary"}
                    className="w-full"
                    leftIcon={plan.monthlyPrice === 0 ? undefined : <Zap className="w-4 h-4" />}
                  >
                    {plan.monthlyPrice === 0 ? "Get Started Free" : `Start ${plan.name}`}
                  </Button>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-text-muted text-sm mt-10"
        >
          All plans include a 7-day free trial on paid tiers. Cancel anytime. No credit card required for Free plan.
        </motion.p>
      </div>
    </section>
  );
}
