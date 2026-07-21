interface LogoProps {
  onClick: () => void;
  className?: string;
}

export function Logo({ onClick, className = "" }: LogoProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg ${className}`}
      aria-label="BitGenius home"
    >
      <svg width="24" height="24" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="flex-shrink-0">
        <circle cx="5" cy="5" r="3" fill="#A855F7" />
        <circle cx="21" cy="5" r="2" fill="#A855F7" opacity="0.45" />
        <circle cx="5" cy="21" r="2" fill="#A855F7" opacity="0.45" />
        <rect x="9" y="3.5" width="13" height="3" rx="1.5" fill="currentColor" className="text-foreground" />
        <rect x="9" y="10" width="9" height="3" rx="1.5" fill="currentColor" className="text-foreground" />
        <rect x="4" y="16.5" width="18" height="3" rx="1.5" fill="currentColor" className="text-foreground" />
      </svg>
      <span className="font-extrabold text-[1.1rem] tracking-tight leading-none text-foreground">Bit</span>
      <span className="font-extrabold text-[1.1rem] tracking-tight leading-none text-primary -ml-1">Genius</span>
    </button>
  );
}
