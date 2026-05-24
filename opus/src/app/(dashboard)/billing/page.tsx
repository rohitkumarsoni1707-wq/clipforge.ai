import type { Metadata } from "next";
import { Check, Zap, Star } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PLANS } from "@/lib/constants";

export const metadata: Metadata = { title: "Billing" };

const mockPayments = [
  { date: "May 1, 2025", plan: "Pro", amount: "$49.00", status: "Paid", invoice: "#INV-2025-045" },
  { date: "Apr 1, 2025", plan: "Pro", amount: "$49.00", status: "Paid", invoice: "#INV-2025-032" },
  { date: "Mar 1, 2025", plan: "Starter", amount: "$19.00", status: "Paid", invoice: "#INV-2025-019" },
];

const plansArray = [
  { key: "STARTER", ...PLANS.STARTER },
  { key: "PRO", ...PLANS.PRO },
  { key: "BUSINESS", ...PLANS.BUSINESS },
];

export default function BillingPage() {
  const currentPlan = PLANS.PRO;

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Billing & Plans</h2>
        <p className="text-text-secondary text-sm mt-1">Manage your subscription and payment history</p>
      </div>

      {/* Current plan */}
      <Card variant="glass" animatedBorder padding="lg" className="space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Star className="w-4 h-4 text-primary-light fill-primary-light" />
              <h3 className="text-lg font-bold text-text-primary">Pro Plan</h3>
              <span className="text-xs bg-primary/20 text-primary-light px-2 py-0.5 rounded-full">Active</span>
            </div>
            <p className="text-text-secondary text-sm">$49/month • Renews June 1, 2025</p>
          </div>
          <div className="flex gap-2">
            <form action="/api/payments/portal" method="POST">
              <Button type="submit" variant="secondary" size="sm" id="billing-portal-btn">Manage Subscription</Button>
            </form>
          </div>
        </div>

        {/* Usage meters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-text-secondary">Videos Used</span>
              <span className="text-text-primary font-medium">12 / ∞</span>
            </div>
            <Progress value={0} variant="gradient" size="sm" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-text-secondary">Clips Generated</span>
              <span className="text-text-primary font-medium">47 / 200</span>
            </div>
            <Progress value={23} variant="gradient" size="sm" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-text-secondary">Storage</span>
              <span className="text-text-primary font-medium">8.2 / 100 GB</span>
            </div>
            <Progress value={8} variant="gradient" size="sm" />
          </div>
        </div>
      </Card>

      {/* Upgrade options */}
      <div className="space-y-4">
        <h3 className="text-base font-semibold text-text-primary">Change Plan</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {plansArray.map((plan) => {
            const isCurrent = plan.key === "PRO";
            return (
              <Card key={plan.key} variant={isCurrent ? "glass" : "glass"} padding="md"
                className={`space-y-3 ${isCurrent ? "border-primary/40" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-text-primary">{plan.name}</span>
                  {isCurrent && <span className="text-xs bg-primary/20 text-primary-light px-1.5 py-0.5 rounded">Current</span>}
                </div>
                <div className="text-2xl font-extrabold text-text-primary">${plan.monthlyPrice}<span className="text-sm text-text-muted font-normal">/mo</span></div>
                <ul className="space-y-1.5">
                  {plan.features.slice(0, 4).map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-text-secondary">
                      <Check className="w-3 h-3 text-success flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <Link href={`/api/payments/checkout?plan=${plan.key.toLowerCase()}`} id={`billing-upgrade-${plan.key.toLowerCase()}`}>
                  <Button variant={isCurrent ? "secondary" : "primary"} size="sm" className="w-full" disabled={isCurrent}>
                    {isCurrent ? "Current Plan" : "Switch to " + plan.name}
                  </Button>
                </Link>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Coupon code */}
      <Card variant="glass" padding="md">
        <h4 className="text-sm font-semibold text-text-primary mb-3">Redeem Coupon Code</h4>
        <div className="flex gap-3">
          <input
            id="coupon-input"
            type="text"
            placeholder="Enter coupon code..."
            className="flex-1 h-9 px-3 rounded-xl text-sm bg-surface border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50"
          />
          <Button variant="secondary" size="sm" id="coupon-apply-btn">Apply</Button>
        </div>
      </Card>

      {/* Payment history */}
      <div className="space-y-4">
        <h3 className="text-base font-semibold text-text-primary">Payment History</h3>
        <Card variant="glass" padding="none" className="overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs text-text-muted px-5 py-3">Date</th>
                <th className="text-left text-xs text-text-muted px-5 py-3">Plan</th>
                <th className="text-left text-xs text-text-muted px-5 py-3">Amount</th>
                <th className="text-left text-xs text-text-muted px-5 py-3">Status</th>
                <th className="text-left text-xs text-text-muted px-5 py-3">Invoice</th>
              </tr>
            </thead>
            <tbody>
              {mockPayments.map((p, i) => (
                <tr key={i} className="border-b border-border last:border-0 hover:bg-surface-hover/50 transition-colors">
                  <td className="px-5 py-3 text-sm text-text-primary">{p.date}</td>
                  <td className="px-5 py-3 text-sm text-text-secondary">{p.plan}</td>
                  <td className="px-5 py-3 text-sm font-mono text-text-primary">{p.amount}</td>
                  <td className="px-5 py-3"><span className="text-xs text-success bg-success-muted px-2 py-0.5 rounded-full">{p.status}</span></td>
                  <td className="px-5 py-3"><a href="#" className="text-xs text-primary-light hover:text-primary">{p.invoice}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
