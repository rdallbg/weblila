import { motion } from "motion/react";
import { SectionLabel } from "../atoms/SectionLabel";
import { TestimonialCard } from "../molecules/TestimonialCard";
import { useI18n } from "../../i18n";
import { TESTIMONIAL_DATA } from "../../data/pricing";

export function TestimonialsSection() {
  const { t } = useI18n();

  return (
    <section className="relative py-14 sm:py-20 md:py-24 xl:py-28 bg-muted/15 overflow-hidden">
      {/* Subtle background image */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-[0.06]">
        <img
          src="https://images.unsplash.com/photo-1644088379091-d574269d422f?w=1600&q=60"
          alt=""
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="relative z-10 max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <SectionLabel>{t.testimonials.sectionLabel}</SectionLabel>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-extrabold text-foreground mb-3"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {t.testimonials.headline}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIAL_DATA.map((data, i) => (
            <motion.div
              key={data.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
            >
              <TestimonialCard
                quote={t.testimonials.items[i].quote}
                name={data.name}
                title={data.title}
                company={data.company}
                rating={data.rating}
                initials={data.initials}
                index={i}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
