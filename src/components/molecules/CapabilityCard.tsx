import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";

interface CapabilityCardProps {
  Icon: React.ElementType;
  color: string;
  title: string;
  desc: string;
  learnMore: string;
  index: number;
  onClick: () => void;
}

export function CapabilityCard({ Icon, color, title, desc, learnMore, index, onClick }: CapabilityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.09, duration: 0.42 }}
      whileHover={{ y: -4 }}
      className="group bg-card border border-border rounded-2xl p-6 md:p-7 cursor-pointer hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
      onClick={onClick}
    >
      <div
        className="w-11 h-11 md:w-12 md:h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
        style={{ background: `${color}15`, color }}
      >
        <Icon size={20} strokeWidth={1.6} />
      </div>
      <h3 className="font-bold text-foreground text-base md:text-lg mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
      <div className="flex items-center gap-1 mt-5 text-primary text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {learnMore} <ChevronRight size={12} />
      </div>
    </motion.div>
  );
}
