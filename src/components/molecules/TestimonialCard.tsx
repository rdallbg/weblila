import { motion } from "motion/react";
import { Stars } from "../atoms/Stars";

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  company: string;
  rating: number;
  initials: string;
  index: number;
}

export function TestimonialCard({ quote, name, title, company, rating, initials, index }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-card border border-border rounded-2xl p-6 md:p-7 flex flex-col hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
    >
      <Stars count={rating} />
      <blockquote className="text-foreground text-sm leading-relaxed mt-4 mb-6 flex-1">
        "{quote}"
      </blockquote>
      <div className="flex items-center gap-3 pt-5 border-t border-border">
        <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-xs flex-shrink-0">
          {initials}
        </div>
        <div>
          <div className="font-semibold text-foreground text-sm">{name}</div>
          <div className="text-muted-foreground text-xs">{title} · {company}</div>
        </div>
      </div>
    </motion.div>
  );
}
