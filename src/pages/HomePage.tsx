import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "../components/organisms/HeroSection";
import { PricingSection } from "../components/organisms/PricingSection";
import { TestimonialsSection } from "../components/organisms/TestimonialsSection";
import { FAQSection } from "../components/organisms/FAQSection";
import { CTASection } from "../components/organisms/CTASection";
import { SectionLabel } from "../components/atoms/SectionLabel";
import { CapabilityCard } from "../components/molecules/CapabilityCard";
import { SolutionCard } from "../components/molecules/SolutionCard";
import { useI18n } from "../i18n";
import { CAPABILITIES } from "../data/capabilities";
import { SOLUTIONS } from "../data/solutions";
import { CLIENT_LOGOS } from "../data/pricing";
import type { Page } from "../types";

interface HomePageProps {
  onNavigate: (p: Page) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useI18n();

  return (
    <>
      <HeroSection onNavigate={onNavigate} />

      {/* Quote — two-column with team photo */}
      <section className="py-14 sm:py-20 md:py-24 xl:py-28 bg-muted/30 border-y border-border overflow-hidden">
        <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Quote text */}
            <div>
              <div className="text-primary/30 mb-6">
                <svg width="44" height="32" fill="currentColor" viewBox="0 0 44 32" aria-hidden="true">
                  <path d="M0 32V20.235C0 11.765 3.882 5.294 11.647 0l3.882 4.118C11.059 6.98 8.706 11.059 8.235 16.235H16V32H0ZM24 32V20.235C24 11.765 27.882 5.294 35.647 0l3.882 4.118C35.059 6.98 32.706 11.059 32.235 16.235H40V32H24Z" />
                </svg>
              </div>
              <blockquote
                className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground leading-snug mb-8"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {t.quote.text}
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm" aria-hidden="true">JK</div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{t.quote.name}</div>
                  <div className="text-muted-foreground text-xs">{t.quote.role}</div>
                </div>
              </div>
            </div>
            {/* Team image */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative rounded-2xl overflow-hidden h-56 sm:h-72 lg:h-80 xl:h-96"
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
                alt="Team collaborating with BitGenius"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent mix-blend-multiply" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-14 sm:py-20 md:py-24 xl:py-28 bg-background">
        <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <SectionLabel>{t.capabilities.sectionLabel}</SectionLabel>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              {t.capabilities.headline}
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">{t.capabilities.sub}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
            {CAPABILITIES.map((cap, i) => (
              <CapabilityCard
                key={cap.key}
                Icon={cap.Icon}
                color={cap.color}
                title={t.capabilities.items[i].title}
                desc={t.capabilities.items[i].desc}
                learnMore={t.capabilities.learnMore}
                index={i}
                onClick={() => onNavigate("platform")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Solutions grid */}
      <section className="py-14 sm:py-20 md:py-24 xl:py-28 bg-muted/15">
        <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-14">
            <SectionLabel>{t.solutions.sectionLabel}</SectionLabel>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              {t.solutions.headline}
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">{t.solutions.sub}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {SOLUTIONS.map((sol, i) => (
              <SolutionCard
                key={sol.key}
                Icon={sol.Icon}
                label={t.solutions.items[i].label}
                desc={t.solutions.items[i].desc}
                explore={t.solutions.explore}
                index={i}
                onClick={() => onNavigate("solutions")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Client logos */}
      <section className="py-10 sm:py-14 md:py-16 bg-background border-y border-border">
        <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
          <p className="text-center text-xs font-bold text-muted-foreground/50 mb-6 sm:mb-8 tracking-[0.2em] uppercase">
            {t.clientLogos.label}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-3 sm:gap-y-4">
            {CLIENT_LOGOS.map((logo) => (
              <div key={logo} className="text-sm sm:text-base xl:text-[1.1rem] font-extrabold text-muted-foreground/25 hover:text-muted-foreground/55 transition-colors duration-200 cursor-default select-none">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      <PricingSection onNavigate={onNavigate} />
      <TestimonialsSection />
      <FAQSection />
      <CTASection onNavigate={onNavigate} />
    </>
  );
}
