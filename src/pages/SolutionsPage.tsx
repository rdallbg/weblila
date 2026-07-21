import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ArrowRight } from "lucide-react";
import { SectionLabel } from "../components/atoms/SectionLabel";
import { Button } from "../components/atoms/Button";
import { TestimonialsSection } from "../components/organisms/TestimonialsSection";
import { CTASection } from "../components/organisms/CTASection";
import { useI18n } from "../i18n";
import { SOLUTIONS, SOLUTION_METRICS } from "../data/solutions";
import type { Page, SolutionKey } from "../types";

interface SolutionsPageProps {
  onNavigate: (p: Page) => void;
}

export function SolutionsPage({ onNavigate }: SolutionsPageProps) {
  const [active, setActive] = useState<SolutionKey>("it");
  const { t } = useI18n();
  const sol = t.solutionDetails[active];
  const solData = SOLUTIONS.find((s) => s.key === active)!;
  const metrics = SOLUTION_METRICS[active];

  return (
    <>
      {/* Sticky sub-nav */}
      <div className="sticky top-14 sm:top-16 z-40 bg-background/90 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
          <div className="flex overflow-x-auto gap-0 scrollbar-hide" role="tablist" aria-label="Solutions">
            {SOLUTIONS.map((s, i) => (
              <button
                key={s.key}
                role="tab"
                aria-selected={active === s.key}
                onClick={() => setActive(s.key)}
                className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap border-b-2 transition-all duration-200 ${
                  active === s.key
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <s.Icon size={12} strokeWidth={1.8} aria-hidden="true" className="sm:w-3.5 sm:h-3.5 flex-shrink-0" />
                <span className="hidden xs:inline sm:inline">{t.solutions.items[i].label}</span>
                <span className="xs:hidden sm:hidden">{t.solutions.items[i].label.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.22 }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                {/* Left */}
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                      <solData.Icon size={20} strokeWidth={1.6} />
                    </div>
                    <SectionLabel className="mb-0">{sol.sectionLabel}</SectionLabel>
                  </div>
                  <h2
                    className="text-xl sm:text-3xl md:text-4xl xl:text-5xl font-extrabold text-foreground mb-5 leading-tight"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {sol.headline}
                  </h2>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 md:mb-10">{sol.sub}</p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-8 md:mb-10">
                    {metrics.map((m, i) => (
                      <div key={i} className="bg-card border border-border rounded-xl p-2.5 sm:p-3 md:p-4 text-center">
                        <div
                          className="text-lg sm:text-xl md:text-2xl font-extrabold text-primary mb-1 leading-none"
                          style={{ fontFamily: "'Outfit', sans-serif" }}
                        >
                          {m.value}
                        </div>
                        <div className="text-xs text-muted-foreground leading-snug">{sol.metricLabels[i]}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button size="lg" icon={<ArrowRight size={15} />}>{sol.cta}</Button>
                    <Button variant="outline" size="lg">{sol.templateCta}</Button>
                  </div>
                </div>

                {/* Right — image + use cases */}
                <div>
                  <motion.div
                    key={`img-${active}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="relative rounded-2xl overflow-hidden h-40 sm:h-52 mb-6 border border-border"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1000&q=80"
                      alt="Team using BitGenius"
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                    />
                    <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(151,64,235,0.3) 0%, transparent 55%), linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.5) 100%)" }} />
                  </motion.div>
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground/60 mb-4">
                    {sol.useCasesLabel}
                  </div>
                  <div className="space-y-2.5">
                    {sol.useCases.map((uc, i) => (
                      <motion.div
                        key={uc}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.065, duration: 0.3 }}
                        className="flex items-start gap-3.5 bg-card border border-border rounded-xl p-3.5 md:p-4 hover:border-primary/25 hover:bg-muted/30 transition-all duration-200"
                      >
                        <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check size={10} className="text-primary" />
                        </div>
                        <span className="text-foreground text-sm">{uc}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <TestimonialsSection />
      <CTASection onNavigate={onNavigate} />
    </>
  );
}
