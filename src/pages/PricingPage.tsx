import { PricingSection } from "../components/organisms/PricingSection";
import { FAQSection } from "../components/organisms/FAQSection";
import { CTASection } from "../components/organisms/CTASection";
import { SectionLabel } from "../components/atoms/SectionLabel";
import { useI18n } from "../i18n";
import type { Page } from "../types";

interface PricingPageProps {
  onNavigate: (p: Page) => void;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  const { t } = useI18n();

  return (
    <>
      <div className="relative pt-24 sm:pt-28 md:pt-32 pb-0 bg-background overflow-hidden">
        {/* Decorative abstract background strip */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-64 overflow-hidden opacity-[0.18] pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1762279389083-abf71f22d338?w=1600&q=60"
            alt=""
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
        </div>
        <div className="relative z-10 max-w-2xl xl:max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <SectionLabel>{t.pricing.sectionLabel}</SectionLabel>
          <h1
            className="text-2xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold text-foreground mb-5 leading-tight"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {t.pricing.headline}
          </h1>
          <p className="text-muted-foreground text-base md:text-lg xl:text-xl mb-0">{t.pricing.sub}</p>
        </div>
      </div>
      <PricingSection onNavigate={onNavigate} showTable />
      <FAQSection />
      <CTASection onNavigate={onNavigate} />
    </>
  );
}
