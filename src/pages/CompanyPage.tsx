import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Globe, Lock, Database, Network, Building2, Check } from "lucide-react";
import { SectionLabel } from "../components/atoms/SectionLabel";
import { Button } from "../components/atoms/Button";
import { CTASection } from "../components/organisms/CTASection";
import { useI18n } from "../i18n";
import type { Page, CompanyTab } from "../types";

const ENTERPRISE_ICONS = [Shield, Globe, Lock, Database, Network, Building2];

interface CompanyPageProps {
  onNavigate: (p: Page) => void;
}

export function CompanyPage({ onNavigate }: CompanyPageProps) {
  const [tab, setTab] = useState<CompanyTab>("about");
  const { t } = useI18n();
  const co = t.company;

  return (
    <>
      {/* Tab bar */}
      <div className="pt-14 sm:pt-16 bg-background border-b border-border">
        <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
          <div className="flex gap-0.5 overflow-x-auto scrollbar-hide" role="tablist">
            {(["about", "enterprise", "security"] as CompanyTab[]).map((tabKey) => (
              <button
                key={tabKey}
                role="tab"
                aria-selected={tab === tabKey}
                onClick={() => setTab(tabKey)}
                className={`px-3 sm:px-5 py-3.5 sm:py-4 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-all ${
                  tab === tabKey ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {co.tabs[tabKey]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
          <AnimatePresence mode="wait">

            {/* ABOUT */}
            {tab === "about" && (
              <motion.div key="about" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <div className="max-w-3xl mb-12 md:mb-16">
                  <SectionLabel>{co.about.sectionLabel}</SectionLabel>
                  <h1
                    className="text-2xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold text-foreground mb-6 leading-tight"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {co.about.headline}
                  </h1>
                  <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-5">{co.about.p1}</p>
                  <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">{co.about.p2}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-12 md:mb-16">
                  {co.about.companyStats.map((s) => (
                    <div key={s.label} className="bg-card border border-border rounded-2xl p-4 sm:p-5 md:p-6 text-center">
                      <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>{s.value}</div>
                      <div className="text-xs text-muted-foreground leading-snug">{s.label}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
                  <div>
                    <h2 className="text-xl md:text-2xl font-extrabold text-foreground mb-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {co.about.valuesHeadline}
                    </h2>
                    <div className="space-y-5">
                      {co.about.values.map((v) => (
                        <div key={v.title} className="flex items-start gap-4">
                          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2.5" aria-hidden="true" />
                          <div>
                            <div className="font-semibold text-foreground text-sm mb-1">{v.title}</div>
                            <div className="text-muted-foreground text-sm leading-relaxed">{v.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden h-64 md:h-80 border border-border">
                    <img
                      src="https://images.unsplash.com/photo-1681949287382-052ea3954a51?w=1200&q=80"
                      alt="BitGenius team"
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                    />
                    <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(151,64,235,0.2) 0%, transparent 50%), linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.4) 100%)" }} />
                  </div>
                </div>
              </motion.div>
            )}

            {/* ENTERPRISE */}
            {tab === "enterprise" && (
              <motion.div key="enterprise" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <div className="max-w-3xl mb-12 md:mb-14">
                  <SectionLabel>{co.enterprise.sectionLabel}</SectionLabel>
                  <h1
                    className="text-2xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold text-foreground mb-6 leading-tight"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {co.enterprise.headline}
                  </h1>
                  <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">{co.enterprise.sub}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10 md:mb-12">
                  {co.enterprise.features.map((f, i) => {
                    const Icon = ENTERPRISE_ICONS[i];
                    return (
                      <motion.div
                        key={f.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.07 }}
                        className="bg-card border border-border rounded-2xl p-6 hover:border-primary/25 transition-all"
                      >
                        <div className="p-2.5 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                          <Icon size={18} strokeWidth={1.6} />
                        </div>
                        <h3 className="font-bold text-foreground mb-2">{f.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                      </motion.div>
                    );
                  })}
                </div>

                <div
                  className="rounded-2xl p-10 md:p-12 text-center"
                  style={{ background: "linear-gradient(135deg, #9740EB 0%, #6366F1 100%)" }}
                >
                  <h2 className="text-xl md:text-2xl font-extrabold text-white mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {co.enterprise.ctaHeadline}
                  </h2>
                  <p className="text-white/60 mb-7 max-w-lg mx-auto text-sm md:text-base">{co.enterprise.ctaSub}</p>
                  <Button variant="white" size="lg">{co.enterprise.ctaBtn}</Button>
                </div>
              </motion.div>
            )}

            {/* SECURITY */}
            {tab === "security" && (
              <motion.div key="security" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                <div className="max-w-3xl mb-12 md:mb-14">
                  <SectionLabel>{co.security.sectionLabel}</SectionLabel>
                  <h1
                    className="text-2xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold text-foreground mb-6 leading-tight"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {co.security.headline}
                  </h1>
                  <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">{co.security.sub}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {co.security.panels.map((panel) => (
                    <div key={panel.title} className="bg-card border border-border rounded-2xl p-6">
                      <h3 className="font-bold text-foreground mb-4 flex items-center gap-2 text-sm">
                        <Shield size={15} className="text-primary" aria-hidden="true" />
                        {panel.title}
                      </h3>
                      <ul className="space-y-3">
                        {panel.items.map((item) => (
                          <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                            <Check size={12} className="text-primary flex-shrink-0" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-border">
                  <img
                    src="https://images.unsplash.com/photo-1614064548237-096f735f344f?w=1200&q=80"
                    alt="Enterprise security"
                    className="w-full h-48 md:h-56 object-cover object-center"
                    loading="lazy"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 md:p-8 text-center">
                    <Shield size={28} className="text-primary mx-auto mb-3" aria-hidden="true" />
                    <h3 className="font-bold text-foreground text-lg md:text-xl mb-2">{co.security.reviewHeadline}</h3>
                    <p className="text-muted-foreground text-sm mb-5 max-w-lg mx-auto">{co.security.reviewSub}</p>
                    <Button variant="outline">{co.security.reviewBtn}</Button>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </>
  );
}
