import { motion } from "motion/react";
import { Check, Star } from "lucide-react";
import { Button } from "../atoms/Button";

interface PlanCardProps {
  name: string;
  tagline: string;
  price: { monthly: number | null; annual: number | null };
  features: readonly string[];
  cta: string;
  highlighted: boolean;
  isAnnual: boolean;
  mostPopular: string;
  customPrice: string;
  perMonth: string;
  index: number;
  onSelect: () => void;
}

export function PlanCard({
  name, tagline, price, features, cta, highlighted, isAnnual,
  mostPopular, customPrice, perMonth, index, onSelect,
}: PlanCardProps) {
  const displayPrice = isAnnual ? price.annual : price.monthly;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className={`rounded-2xl p-7 md:p-8 flex flex-col transition-all duration-300 ${
        highlighted
          ? "bg-primary shadow-2xl shadow-primary/25 md:scale-[1.025]"
          : "bg-card border border-border hover:border-primary/25"
      }`}
    >
      {highlighted && (
        <div className="flex items-center gap-1.5 text-white/70 text-xs font-bold uppercase tracking-widest mb-3">
          <Star size={10} className="fill-white/70" />
          {mostPopular}
        </div>
      )}
      <h3
        className={`text-xl md:text-2xl font-extrabold mb-1 ${highlighted ? "text-white" : "text-foreground"}`}
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {name}
      </h3>
      <div className={`text-xs font-medium mb-6 ${highlighted ? "text-white/50" : "text-muted-foreground"}`}>
        {tagline}
      </div>

      <div className="mb-7">
        {displayPrice !== null ? (
          <div className="flex items-end gap-1">
            <span
              className={`text-4xl md:text-5xl font-extrabold leading-none ${highlighted ? "text-white" : "text-foreground"}`}
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              ${displayPrice}
            </span>
            <span className={`text-sm mb-1 ${highlighted ? "text-white/45" : "text-muted-foreground"}`}>
              {perMonth}
            </span>
          </div>
        ) : (
          <div
            className={`text-4xl md:text-5xl font-extrabold leading-none ${highlighted ? "text-white" : "text-foreground"}`}
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {customPrice}
          </div>
        )}
      </div>

      <ul className="space-y-3 flex-1 mb-8">
        {features.map((f) => (
          <li key={f} className={`flex items-center gap-3 text-sm ${highlighted ? "text-white/85" : "text-foreground"}`}>
            <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${highlighted ? "bg-white/20" : "bg-primary/12"}`}>
              <Check size={9} className={highlighted ? "text-white" : "text-primary"} />
            </div>
            {f}
          </li>
        ))}
      </ul>

      <Button variant={highlighted ? "white" : "outline"} fullWidth onClick={onSelect}>
        {cta}
      </Button>
    </motion.div>
  );
}
