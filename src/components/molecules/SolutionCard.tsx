import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface SolutionCardProps {
  Icon: React.ElementType;
  label: string;
  desc: string;
  explore: string;
  index: number;
  onClick: () => void;
}

export function SolutionCard({ Icon, label, desc, explore, index, onClick }: SolutionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      whileHover={{ y: -3 }}
      className="group bg-card border border-border rounded-2xl p-5 md:p-6 cursor-pointer hover:border-primary/25 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
      onClick={onClick}
    >
      <div className="flex items-start gap-3 md:gap-4">
        <div className="p-2.5 rounded-xl bg-primary/10 text-primary flex-shrink-0 group-hover:bg-primary/18 transition-colors">
          <Icon size={18} strokeWidth={1.7} />
        </div>
        <div className="min-w-0">
          <h3 className="font-bold text-foreground mb-1.5 text-sm md:text-[0.95rem]">{label}</h3>
          <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">{desc}</p>
        </div>
      </div>
      <div className="flex items-center gap-1 mt-4 text-primary text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {explore} <ArrowRight size={11} />
      </div>
    </motion.div>
  );
}
