import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "../atoms/Button";
import { useI18n } from "../../i18n";
import { STAT_VALUES } from "../../data/pricing";
import type { Page } from "../../types";

interface HeroSectionProps {
  onNavigate: (p: Page) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { t } = useI18n();

  return (
    <section
      className="relative overflow-hidden bg-[#0A0A0A] pt-14 sm:pt-16 pb-0"
      aria-label="Hero"
    >
      {/* Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 90% 65% at 50% 28%, rgba(168,85,247,0.22) 0%, rgba(99,102,241,0.07) 50%, transparent 75%)" }}
      />
      {/* Dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.04, backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "36px 36px" }}
      />

      <div className="relative z-10 w-full max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 xl:px-8 text-center pt-16 sm:pt-20 md:pt-24 xl:pt-28">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 text-purple-400 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-7 sm:mb-8 md:mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse flex-shrink-0" aria-hidden="true" />
            {t.hero.badge}
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-[2.4rem] leading-[1.08] sm:text-5xl md:text-[3.5rem] lg:text-[4.25rem] xl:text-[5rem] 2xl:text-[5.75rem] font-extrabold tracking-tight text-white mb-4 sm:mb-5 md:mb-6"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {t.hero.headline1}
          <br />
          <span style={{ background: "linear-gradient(135deg, #A855F7 0%, #6366F1 60%, #8B5CF6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {t.hero.headline2}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="text-sm sm:text-base md:text-lg xl:text-xl 2xl:text-2xl text-white/55 max-w-sm sm:max-w-lg md:max-w-2xl xl:max-w-3xl 2xl:max-w-4xl mx-auto mb-7 sm:mb-8 md:mb-10 leading-relaxed"
        >
          {t.hero.sub}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <Button size="lg" icon={<ArrowRight size={16} />} className="w-full sm:w-auto justify-center">
            {t.hero.cta1}
          </Button>
          <button
            onClick={() => onNavigate("platform")}
            className="inline-flex items-center gap-2.5 text-white/65 hover:text-white text-sm md:text-base font-semibold transition-colors w-full sm:w-auto justify-center"
          >
            <span className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors flex-shrink-0">
              <Play size={14} className="ml-0.5" />
            </span>
            {t.hero.cta2}
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-5 sm:mt-6 text-[11px] sm:text-xs text-white/25"
        >
          {t.hero.trust}
        </motion.p>
      </div>

      {/* Product mock image — floating browser window */}
      <motion.div
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.6 }}
        className="relative z-10 w-full max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 xl:px-8 mt-10 sm:mt-14 md:mt-16"
      >
        <div className="rounded-t-2xl border border-white/10 overflow-hidden shadow-[0_0_80px_rgba(168,85,247,0.15)] ring-1 ring-white/5">
          {/* Browser chrome */}
          <div className="bg-[#111113] px-4 py-2.5 flex items-center gap-1.5 border-b border-white/[0.07]">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-[#28C940]" aria-hidden="true" />
            <div className="flex-1 mx-4 bg-white/[0.06] rounded-md h-5 text-[10px] text-white/25 flex items-center px-3 font-mono">
              app.bitgenius.io/dashboard
            </div>
          </div>
          {/* Dashboard image */}
          <div className="relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1714548529197-537c1f0b6aa7?w=1400&q=80"
              alt="BitGenius automation dashboard"
              className="w-full h-48 sm:h-72 md:h-96 xl:h-[460px] object-cover object-center"
              loading="eager"
            />
            {/* Subtle purple tint overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{ background: "linear-gradient(180deg, transparent 40%, rgba(10,10,10,0.7) 100%), linear-gradient(135deg, rgba(168,85,247,0.12) 0%, transparent 60%)" }}
            />
            {/* Floating UI pills */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 bg-black/70 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1.5 text-xs text-white/80">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                12,847 workflows active
              </div>
            </div>
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
              <div className="inline-flex items-center gap-2 bg-purple-500/20 backdrop-blur-sm border border-purple-400/30 rounded-full px-3 py-1.5 text-xs text-purple-300">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                AI processing
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats strip — sits right below the mock, no gap */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="relative z-10 w-full max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto px-4 sm:px-6 xl:px-8"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.06] border-x border-b border-white/[0.08] rounded-b-2xl overflow-hidden">
          {STAT_VALUES.map((value, i) => (
            <div key={i} className="bg-[#0d0d0f] px-3 sm:px-5 md:px-6 py-5 sm:py-6 md:py-7 text-center">
              <div
                className="text-xl sm:text-2xl md:text-[2rem] xl:text-[2.25rem] 2xl:text-[2.5rem] font-extrabold text-white mb-1 leading-none"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {value}
              </div>
              <div className="text-[11px] sm:text-xs md:text-sm font-semibold text-purple-400 mb-0.5 sm:mb-1">{t.stats[i].label}</div>
              <div className="text-[10px] sm:text-xs text-white/30 hidden sm:block">{t.stats[i].sub}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
