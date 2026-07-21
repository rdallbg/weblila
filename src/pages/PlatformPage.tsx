import { motion } from "motion/react";
import { SectionLabel } from "../components/atoms/SectionLabel";
import { CTASection } from "../components/organisms/CTASection";
import { useI18n } from "../i18n";
import { PLATFORM_FEATURES, INTEGRATION_NAMES } from "../data/platform";
import type { Page } from "../types";

interface PlatformPageProps {
  onNavigate: (p: Page) => void;
}

export function PlatformPage({ onNavigate }: PlatformPageProps) {
  const { t } = useI18n();

  return (
    <>
      <section className="pt-20 sm:pt-28 md:pt-32 pb-14 sm:pb-16 md:pb-20 bg-background">
        <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
          {/* Page header — text + visual side by side on large screens */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16 md:mb-20 xl:mb-24">
            <div>
              <SectionLabel>{t.platform.sectionLabel}</SectionLabel>
              <h1
                className="text-2xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold text-foreground mb-6 leading-tight"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {t.platform.headline}
              </h1>
              <p className="text-muted-foreground text-base md:text-lg xl:text-xl leading-relaxed">{t.platform.sub}</p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative rounded-2xl overflow-hidden h-56 sm:h-72 lg:h-80 xl:h-96 border border-border"
            >
              <img
                src="https://images.unsplash.com/photo-1644088379091-d574269d422f?w=1200&q=80"
                alt="Data visualization network"
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
              <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(168,85,247,0.25) 0%, transparent 60%), linear-gradient(180deg, transparent 50%, rgba(10,10,10,0.5) 100%)" }} />
              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-black/60 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5 text-xs text-white/80">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                {t.platform.sectionLabel}
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_FEATURES.map((f, i) => (
              <motion.div
                key={f.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.42 }}
                className="group bg-card border border-border rounded-2xl p-5 sm:p-6 md:p-7 xl:p-8 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-5 group-hover:bg-primary/18 transition-colors">
                  <f.Icon size={22} strokeWidth={1.6} />
                </div>
                <h3
                  className="text-lg md:text-xl font-bold text-foreground mb-3"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {t.platform.features[i].title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{t.platform.features[i].desc}</p>
                <div className="text-xs text-muted-foreground/70 leading-relaxed bg-muted/50 rounded-xl p-3.5 border border-border">
                  {t.platform.features[i].detail}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 md:mt-20 xl:mt-24 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground/50 mb-8">
              {t.platform.integrationsLabel}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-4">
              {INTEGRATION_NAMES.map((n) => (
                <div key={n} className="text-sm font-bold text-muted-foreground/25 hover:text-muted-foreground/55 transition-colors select-none">
                  {n}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTASection onNavigate={onNavigate} />
    </>
  );
}
