import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "../atoms/Button";
import { useI18n } from "../../i18n";
import type { Page } from "../../types";

interface CTASectionProps {
  onNavigate: (p: Page) => void;
}

export function CTASection({ onNavigate }: CTASectionProps) {
  const { t } = useI18n();

  return (
    <section className="py-16 sm:py-24 md:py-32 relative overflow-hidden bg-[#0A0A0A]">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 75% 90% at 50% 55%, rgba(168,85,247,0.22) 0%, rgba(99,102,241,0.08) 50%, transparent 75%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ opacity: 0.03, backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "36px 36px" }}
      />
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold text-white mb-5 leading-tight"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {t.cta.headline1}
          <br />
          <span style={{ background: "linear-gradient(135deg, #A855F7 0%, #6366F1 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {t.cta.headline2}
          </span>
        </motion.h2>
        <p className="text-white/45 text-base md:text-lg mb-8 md:mb-10">{t.cta.sub}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" icon={<ArrowRight size={16} />}>{t.cta.cta1}</Button>
          <button
            onClick={() => onNavigate("pricing")}
            className="text-white/55 hover:text-white text-sm sm:text-base font-semibold transition-colors underline-offset-4 hover:underline"
          >
            {t.cta.cta2}
          </button>
        </div>
      </div>
    </section>
  );
}
