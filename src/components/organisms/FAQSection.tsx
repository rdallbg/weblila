import { SectionLabel } from "../atoms/SectionLabel";
import { FAQItem } from "../molecules/FAQItem";
import { useAccordion } from "../../hooks";
import { useI18n } from "../../i18n";

export function FAQSection() {
  const { t } = useI18n();
  const { toggle, isOpen } = useAccordion();

  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="max-w-3xl 2xl:max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-14">
          <SectionLabel>{t.faq.sectionLabel}</SectionLabel>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-3"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {t.faq.headline}
          </h2>
        </div>
        <div className="space-y-2">
          {t.faq.items.map((item, i) => (
            <FAQItem
              key={i}
              question={item.q}
              answer={item.a}
              isOpen={isOpen(i)}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
