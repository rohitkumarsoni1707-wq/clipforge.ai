import type { Metadata } from "next";
import { Hero } from "@/components/landing/hero";
import { StatsCounter } from "@/components/landing/stats-counter";
import { HowItWorks } from "@/components/landing/how-it-works";
import { FeaturesGrid } from "@/components/landing/features-grid";
import { Testimonials } from "@/components/landing/testimonials";
import { PricingSection } from "@/components/landing/pricing-section";
import { CtaSection } from "@/components/landing/cta-section";

export const metadata: Metadata = {
  title: "ClipForge AI — Transform Long Videos into Viral Short Clips",
  description:
    "AI-powered video clipping platform. Convert podcasts, interviews, and streams into viral YouTube Shorts, TikTok, and Instagram Reels automatically.",
};

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <StatsCounter />
      <HowItWorks />
      <FeaturesGrid />
      <Testimonials />
      <PricingSection />
      <CtaSection />
    </div>
  );
}
