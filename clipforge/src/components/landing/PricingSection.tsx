"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap, Crown, Building2, ArrowRight, Star } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    id: "free",
    name: "Free",
    icon: Zap,
    price: { monthly: 0, annual: 0 },
    description: "Perfect for trying out ClipForge AI",
    badge: null,
    color: "border-white/10",
    btnClass: "btn-ghost",
    features: [
      "100 AI credits/month",
      "Up to 3 projects",
      "1GB video upload limit",
      "720p export quality",
      "Basic caption styles (3)",
      "Watermark on exports",
      "Community support",
    ],
    notIncluded: ["4K exports", "Custom branding", "API access"],
  },
  {
    id: "pro",
    name: "Pro",
    icon: Crown,
    price: { monthly: 29, annual: 19 },
    description: "For serious content creators",
    badge: "Most Popular",
    color: "border-purple-500/40",
    btnClass: "btn-primary",
    features: [
      "1,000 AI credits/month",
      "Unlimited projects",
      "10GB video upload limit",
      "Up to 4K/60fps export",
      "All 8 caption styles",
      "No watermark",
      "Priority AI processing",
      "Auto-reframe (all ratios)",
      "AI viral score",
      "AI titles & hashtags",
      "Priority email support",
    ],
    notIncluded: ["Team collaboration", "API access"],
  },
  {
    id: "business",
    name: "Business",
    icon: Building2,
    price: { monthly: 99, annual: 69 },
    description: "For agencies and teams",
    badge: "Best Value",
    color: "border-orange-500/30",
    btnClass: "btn-orange",
    features: [
      "10,000 AI credits/month",
      "Unlimited everything",
      "25GB video upload limit",
      "4K/60fps exports",
      "All caption styles + custom",
      "Brand kit system",
      "Team collaboration (10 seats)",
      "Full API access",
      "White-label exports",
      "Custom AI fine-tuning",
      "Auto social posting",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    notIncluded: [],
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-28 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-4">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-[#a1a1c0] text-lg mb-8">Start free. Scale as you grow. No hidden fees.</p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 glass rounded-full p-1.5 border border-white/10">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                !annual ? "bg-purple-500 text-white shadow-glow-sm" : "text-[#a1a1c0] hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                annual ? "bg-purple-500 text-white shadow-glow-sm" : "text-[#a1a1c0] hover:text-white"
              }`}
            >
              Annual
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full border border-green-500/30">
                Save 34%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative glass-card rounded-2xl p-7 border ${plan.color} flex flex-col ${
                plan.id === "pro" ? "ring-1 ring-purple-500/40 shadow-glow-purple scale-[1.02]" : ""
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className={`badge text-xs px-4 py-1 ${plan.id === "pro" ? "badge-purple" : "badge-orange"}`}>
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Icon + Name */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  plan.id === "pro"
                    ? "bg-gradient-to-br from-purple-500 to-violet-500"
                    : plan.id === "business"
                    ? "bg-gradient-to-br from-orange-500 to-amber-500"
                    : "bg-white/10"
                }`}>
                  <plan.icon size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-white">{plan.name}</h3>
                  <p className="text-xs text-[#6b6b8a]">{plan.description}</p>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-end gap-1.5">
                  <span className="font-display text-4xl font-extrabold text-white">
                    ${annual ? plan.price.annual : plan.price.monthly}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span className="text-[#6b6b8a] text-sm mb-1.5">/mo</span>
                  )}
                </div>
                {annual && plan.price.monthly > 0 && (
                  <p className="text-xs text-green-400 mt-0.5">
                    Billed annually — save ${(plan.price.monthly - plan.price.annual) * 12}/yr
                  </p>
                )}
              </div>

              {/* CTA */}
              <Link
                href={plan.id === "free" ? "/signup" : `/signup?plan=${plan.id}`}
                className={`btn ${plan.btnClass} w-full py-3 rounded-xl mb-6 group`}
              >
                {plan.id === "free" ? "Get Started Free" : `Start ${plan.name}`}
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              {/* Features */}
              <ul className="space-y-2.5 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-[#a1a1c0]">
                    <Check size={14} className="text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Enterprise Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 glass-card rounded-2xl p-6 md:p-8 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div>
            <h4 className="font-semibold text-white mb-1">Need an Enterprise plan?</h4>
            <p className="text-sm text-[#a1a1c0]">Custom seats, SLA, dedicated infra, and enterprise SSO. Let's talk.</p>
          </div>
          <a href="mailto:enterprise@clipforge.ai" className="btn btn-ghost flex-shrink-0">
            Contact Sales <ArrowRight size={14} />
          </a>
        </motion.div>

        {/* Trust badges */}
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-xs text-[#6b6b8a]">
          {["✓ No credit card required", "✓ Cancel anytime", "✓ 14-day money-back guarantee", "✓ GDPR compliant"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
