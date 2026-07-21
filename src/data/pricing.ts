import type { Plan, Addon } from "../types";

export const PLANS: Plan[] = [
  { id: "starter",    price: { monthly: 49,  annual: 39  }, highlighted: false },
  { id: "growth",     price: { monthly: 149, annual: 119 }, highlighted: true  },
  { id: "enterprise", price: { monthly: null, annual: null }, highlighted: false },
];

export const ADDONS: Addon[] = [
  { id: "ai_credits", price: 29 },
  { id: "security",   price: 49 },
  { id: "whitelabel", price: 99 },
];

export const CLIENT_LOGOS = [
  "Stripe", "Notion", "Vercel", "Linear", "Shopify", "Atlassian", "Twilio", "HubSpot",
];

export const TESTIMONIAL_DATA = [
  { name: "Sarah Chen",      title: "VP of Engineering",        company: "Stripe", rating: 5, initials: "SC" },
  { name: "Marcus Rodriguez", title: "Chief Marketing Officer", company: "Linear", rating: 5, initials: "MR" },
  { name: "Priya Patel",     title: "Head of People Operations", company: "HubSpot", rating: 5, initials: "PP" },
];

export const STAT_VALUES = ["50M+", "340%", "99.9%", "2,400+"];
