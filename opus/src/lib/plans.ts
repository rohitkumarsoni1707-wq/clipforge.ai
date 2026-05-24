/**
 * Plan configuration
 * Defines all subscription tiers, their limits, and Stripe price IDs.
 */

export interface PlanConfig {
  id: string;
  name: string;
  description: string;
  /** Maximum upload size in bytes */
  maxUploadSize: number;
  /** Maximum video duration in seconds */
  maxVideoDuration: number;
  /** AI credits included per month */
  monthlyCredits: number;
  /** Maximum clips per generation request */
  maxClipsPerGeneration: number;
  /** Maximum stored videos */
  maxStoredVideos: number;
  /** Features available on this plan */
  features: string[];
  /** Stripe price IDs for this plan */
  stripePriceIds: {
    monthly: string;
    yearly: string;
  };
  /** Price in cents */
  prices: {
    monthly: number;
    yearly: number;
  };
}

export const PLANS: Record<string, PlanConfig> = {
  free: {
    id: 'free',
    name: 'Free',
    description: 'Get started with basic clipping',
    maxUploadSize: 500 * 1024 * 1024,         // 500 MB
    maxVideoDuration: 30 * 60,                 // 30 minutes
    monthlyCredits: 10,
    maxClipsPerGeneration: 3,
    maxStoredVideos: 5,
    features: ['Basic clip generation', 'Auto subtitles', 'Standard export'],
    stripePriceIds: { monthly: '', yearly: '' },
    prices: { monthly: 0, yearly: 0 },
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    description: 'For content creators who want more',
    maxUploadSize: 2 * 1024 * 1024 * 1024,    // 2 GB
    maxVideoDuration: 120 * 60,                // 2 hours
    monthlyCredits: 100,
    maxClipsPerGeneration: 8,
    maxStoredVideos: 50,
    features: [
      'Everything in Free',
      'AI viral hooks',
      'Face tracking',
      'Silence removal',
      'Custom subtitles',
      'HD export',
      'B-roll suggestions',
    ],
    stripePriceIds: {
      monthly: process.env.STRIPE_PRO_MONTHLY_PRICE_ID ?? '',
      yearly: process.env.STRIPE_PRO_YEARLY_PRICE_ID ?? '',
    },
    prices: { monthly: 2900, yearly: 29000 }, // $29/mo or $290/yr
  },
  business: {
    id: 'business',
    name: 'Business',
    description: 'For teams and agencies',
    maxUploadSize: 5 * 1024 * 1024 * 1024,    // 5 GB
    maxVideoDuration: 300 * 60,                // 5 hours
    monthlyCredits: 500,
    maxClipsPerGeneration: 12,
    maxStoredVideos: 200,
    features: [
      'Everything in Pro',
      'Priority processing',
      'API access',
      'Team collaboration',
      '4K export',
      'Multi-language subtitles',
      'Custom branding',
    ],
    stripePriceIds: {
      monthly: process.env.STRIPE_BUSINESS_MONTHLY_PRICE_ID ?? '',
      yearly: process.env.STRIPE_BUSINESS_YEARLY_PRICE_ID ?? '',
    },
    prices: { monthly: 7900, yearly: 79000 }, // $79/mo or $790/yr
  },
};

/** Look up a plan config by plan ID, defaults to free */
export function getPlanConfig(planId: string): PlanConfig {
  return PLANS[planId] ?? PLANS.free;
}
