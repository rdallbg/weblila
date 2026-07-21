import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "../../i18n";
import type { Locale } from "../../types";

interface LanguageSwitcherProps {
  className?: string;
  light?: boolean;
}

export function LanguageSwitcher({ className = "", light }: LanguageSwitcherProps) {
  const { locale, setLocale, locales } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const current = locales.find((l) => l.key === locale)!;

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
          light
            ? "text-white/60 hover:text-white hover:bg-white/10"
            : "text-muted-foreground hover:text-foreground hover:bg-muted"
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{current.flag}</span>
        <span>{current.name}</span>
        <ChevronDown size={11} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 mt-1.5 w-36 bg-card border border-border rounded-xl shadow-xl py-1 z-50"
        >
          {locales.map((l) => (
            <button
              key={l.key}
              role="option"
              aria-selected={l.key === locale}
              onClick={() => { setLocale(l.key as Locale); setOpen(false); }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-left transition-colors ${
                l.key === locale
                  ? "text-primary bg-primary/8"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <span>{l.flag}</span>
              {l.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
