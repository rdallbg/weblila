// ─── ROUTING ─────────────────────────────────────────────────────────────────

export type Page = "home" | "platform" | "solutions" | "pricing" | "company";
export type SolutionKey = "it" | "marketing" | "sales" | "finance" | "cx" | "people";
export type NavWithMenu = "Platform" | "Solutions" | "Company";
export type CompanyTab = "about" | "enterprise" | "security";

// ─── i18n ────────────────────────────────────────────────────────────────────

export type Locale = "en" | "es" | "ca" | "de";

// ─── THEME ───────────────────────────────────────────────────────────────────

export type ThemeMode = "dark" | "light";

// ─── PRICING ─────────────────────────────────────────────────────────────────

export type BillingCycle = "monthly" | "annual";

export interface PlanPrice {
  monthly: number | null;
  annual: number | null;
}

export interface Plan {
  id: string;
  price: PlanPrice;
  highlighted: boolean;
}

export interface Addon {
  id: string;
  price: number;
}

// ─── CONTENT ─────────────────────────────────────────────────────────────────

export interface Stat {
  value: string;
  labelKey: string;
  subKey: string;
}

export interface CapabilityData {
  key: string;
  color: string;
}

export interface SolutionData {
  key: SolutionKey;
}

export interface SolutionMetric {
  value: string;
}

export interface PlatformFeatureData {
  key: string;
}

export interface TestimonialData {
  name: string;
  company: string;
  rating: number;
  initials: string;
}

// ─── NAVIGATION ──────────────────────────────────────────────────────────────

export interface MegaMenuItem {
  labelKey: string;
  descKey: string;
  page: Page;
}

export interface NavGroup {
  key: NavWithMenu;
  page: Page;
  items: MegaMenuItem[];
}

// ─── API ─────────────────────────────────────────────────────────────────────

export interface ApiResponse<T = void> {
  ok: boolean;
  data?: T;
  error?: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  message: string;
  plan?: string;
}

export interface NewsletterPayload {
  email: string;
  locale: Locale;
}
