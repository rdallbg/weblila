interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline" | "secondary" | "white";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  type?: "button" | "submit";
  fullWidth?: boolean;
}

const sizes: Record<string, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-sm px-5 py-2.5",
  lg: "text-base px-6 py-3.5 md:px-7",
};

const variants: Record<string, string> = {
  primary:   "bg-primary text-primary-foreground hover:opacity-90 hover:scale-[1.02] shadow-lg shadow-primary/20",
  ghost:     "text-foreground hover:bg-muted",
  outline:   "border border-border text-foreground hover:bg-muted hover:border-primary/30",
  secondary: "bg-secondary text-secondary-foreground hover:bg-muted",
  white:     "bg-white text-primary hover:bg-white/90 shadow-md",
};

export function Button({
  children, variant = "primary", size = "md", onClick, className = "",
  icon, disabled, type = "button", fullWidth,
}: ButtonProps) {
  const base = "inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={[
        base,
        sizes[size],
        variants[variant],
        fullWidth ? "w-full justify-center" : "",
        disabled ? "opacity-50 cursor-not-allowed" : "",
        className,
      ].join(" ")}
    >
      {children}
      {icon && <span className="flex-shrink-0">{icon}</span>}
    </button>
  );
}
