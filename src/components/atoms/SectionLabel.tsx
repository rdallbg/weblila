interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <span className={`inline-block text-xs font-bold tracking-[0.18em] uppercase text-primary mb-4 ${className}`}>
      {children}
    </span>
  );
}
