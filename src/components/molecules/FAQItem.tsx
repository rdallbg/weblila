import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border border-border rounded-2xl overflow-hidden transition-colors hover:border-primary/20">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between px-5 md:px-6 py-4 md:py-5 text-left hover:bg-muted/40 transition-colors"
      >
        <span className="font-semibold text-foreground text-sm pr-4">{question}</span>
        <span className="text-muted-foreground flex-shrink-0">
          {isOpen ? <Minus size={15} /> : <Plus size={15} />}
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-5 pt-1 text-muted-foreground text-sm leading-relaxed border-t border-border">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
