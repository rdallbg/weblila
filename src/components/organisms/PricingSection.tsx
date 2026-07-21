import { Check } from "lucide-react";
import { SectionLabel } from "../atoms/SectionLabel";
import { Button } from "../atoms/Button";
import { PlanCard } from "../molecules/PlanCard";
import { AddonCard } from "../molecules/AddonCard";
import { usePricingToggle } from "../../hooks";
import { useI18n } from "../../i18n";
import { PLANS, ADDONS } from "../../data/pricing";
import type { Page } from "../../types";

interface PricingSectionProps {
  onNavigate: (p: Page) => void;
  showTable?: boolean;
}

export function PricingSection({ onNavigate, showTable }: PricingSectionProps) {
  const { t } = useI18n();
  const { isAnnual, set } = usePricingToggle();

  return (
    <section className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8">
        <div className="text-center mb-10 md:mb-12">
          <SectionLabel>{t.pricing.sectionLabel}</SectionLabel>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground mb-4"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {t.pricing.headline}
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-7">{t.pricing.sub}</p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-1 p-1 bg-muted rounded-xl">
            <button
              onClick={() => set("monthly")}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${!isAnnual ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              {t.pricing.monthly}
            </button>
            <button
              onClick={() => set("annual")}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all flex items-center gap-2 ${isAnnual ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              {t.pricing.annual}
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 px-1.5 py-0.5 rounded-md">
                {t.pricing.saveLabel}
              </span>
            </button>
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12 md:mb-16">
          {PLANS.map((plan, i) => (
            <PlanCard
              key={plan.id}
              name={t.pricing.plans[i].name}
              tagline={t.pricing.plans[i].tagline}
              price={plan.price}
              features={t.pricing.plans[i].features}
              cta={t.pricing.plans[i].cta}
              highlighted={plan.highlighted}
              isAnnual={isAnnual}
              mostPopular={t.pricing.mostPopular}
              customPrice={t.pricing.customPrice}
              perMonth={t.pricing.perMonth}
              index={i}
              onSelect={() => onNavigate("pricing")}
            />
          ))}
        </div>

        {/* Add-ons */}
        <div className="mb-12 md:mb-16">
          <div className="text-center mb-7">
            <h3 className="text-xl font-bold text-foreground mb-1">{t.pricing.addonsHeadline}</h3>
            <p className="text-muted-foreground text-sm">{t.pricing.addonsSub}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {ADDONS.map((addon, i) => (
              <AddonCard
                key={addon.id}
                name={t.pricing.addons[i].name}
                price={addon.price}
                desc={t.pricing.addons[i].desc}
                perMonth={t.pricing.perMonth}
              />
            ))}
          </div>
        </div>

        {/* Feature table (full pricing page only) */}
        {showTable && (
          <div>
            <div className="text-center mb-7">
              <h3 className="text-xl md:text-2xl font-extrabold text-foreground mb-1" style={{ fontFamily: "'Outfit', sans-serif" }}>
                {t.pricing.compareFull}
              </h3>
              <p className="text-muted-foreground text-sm">{t.pricing.compareSub}</p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-border -mx-4 sm:mx-0 px-4 sm:px-0">
              <table className="w-full text-sm min-w-[520px]">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    {t.pricing.tableHeaders.map((h, i) => (
                      <th
                        key={h}
                        className={`px-4 md:px-6 py-4 font-semibold ${i === 0 ? "text-left text-foreground" : "text-center"} ${i === 2 ? "text-primary" : "text-foreground"}`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.pricing.tableRows.map(([feat, ...vals], i) => (
                    <tr key={feat} className={`border-b border-border last:border-0 ${i % 2 === 1 ? "bg-muted/15" : ""}`}>
                      <td className="px-4 md:px-6 py-3.5 text-foreground font-medium text-sm">{feat}</td>
                      {vals.map((v, j) => (
                        <td key={j} className={`px-4 md:px-6 py-3.5 text-center ${v === "—" ? "text-muted-foreground/40" : "text-muted-foreground"}`}>
                          {v === "✓" ? <Check size={15} className="text-primary mx-auto" /> : v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {!showTable && (
          <div className="text-center">
            <Button variant="outline" onClick={() => onNavigate("pricing")}>
              {t.pricing.compareFull}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
