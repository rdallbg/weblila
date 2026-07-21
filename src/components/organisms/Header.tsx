import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Logo } from "../atoms/Logo";
import { Button } from "../atoms/Button";
import { ThemeToggle } from "../atoms/ThemeToggle";
import { LanguageSwitcher } from "../atoms/LanguageSwitcher";
import { useScrollPosition, useMegaMenu } from "../../hooks";
import { useI18n } from "../../i18n";
import { NAV_WITH_MENU, NAV_PAGE_MAP } from "../../data/navigation";
import type { Page, NavWithMenu } from "../../types";

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (p: Page) => void;
  currentPage: Page;
}

export function Header({ isDark, onToggleTheme, onNavigate, currentPage }: HeaderProps) {
  const scrolled = useScrollPosition(24);
  const { open, openMenu, closeMenu, isOpen } = useMegaMenu();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useI18n();

  const navLabels: Record<NavWithMenu, string> = {
    Platform: t.nav.platform,
    Solutions: t.nav.solutions,
    Company: t.nav.company,
  };

  const megaKeys: Record<NavWithMenu, readonly { label: string; desc: string }[]> = {
    Platform: t.nav.mega.platform,
    Solutions: t.nav.mega.solutions,
    Company: t.nav.mega.company,
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl xl:max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8 h-14 sm:h-16 flex items-center justify-between gap-3">
        <Logo onClick={() => { onNavigate("home"); closeMobile(); }} />

        {/* Desktop nav — hidden on mobile/tablet, shown lg+ */}
        <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center" aria-label="Main navigation">
          {NAV_WITH_MENU.map((item) => (
            <div
              key={item}
              className="relative"
              onMouseEnter={() => openMenu(item)}
              onMouseLeave={closeMenu}
            >
              <button
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none ${
                  currentPage === NAV_PAGE_MAP[item]
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                }`}
              >
                {navLabels[item]}
                <ChevronDown size={13} className={`transition-transform duration-200 ${isOpen(item) ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {isOpen(item) && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.14 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72 xl:w-80"
                  >
                    <div className="bg-card border border-border rounded-2xl shadow-2xl p-2.5">
                      {megaKeys[item].map((entry, i) => (
                        <button
                          key={i}
                          onClick={() => { onNavigate(NAV_PAGE_MAP[item]); closeMenu(); }}
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-muted/80 transition-colors text-left group w-full"
                        >
                          <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 text-xs font-bold group-hover:bg-primary/20 transition-colors">
                            {entry.label.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-foreground leading-none mb-0.5 truncate">{entry.label}</div>
                            <div className="text-xs text-muted-foreground truncate">{entry.desc}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          <button
            onClick={() => onNavigate("pricing")}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none ${
              currentPage === "pricing"
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
            }`}
          >
            {t.nav.pricing}
          </button>
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-1.5 flex-shrink-0">
          <LanguageSwitcher />
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <Button variant="ghost" size="sm">{t.nav.signIn}</Button>
          <Button size="sm">{t.nav.getStarted}</Button>
        </div>

        {/* Mobile/tablet controls */}
        <div className="lg:hidden flex items-center gap-0.5 sm:gap-1">
          <LanguageSwitcher />
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="p-2 rounded-lg hover:bg-muted transition-colors ml-0.5"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-background/97 backdrop-blur-xl border-b border-border overflow-hidden"
          >
            <nav className="px-4 sm:px-6 py-4 flex flex-col gap-1 max-w-lg" aria-label="Mobile navigation">
              {NAV_WITH_MENU.map((item) => (
                <button
                  key={item}
                  onClick={() => { onNavigate(NAV_PAGE_MAP[item]); closeMobile(); }}
                  className="text-left px-3 py-3 rounded-xl text-sm font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  {navLabels[item]}
                </button>
              ))}
              <button
                onClick={() => { onNavigate("pricing"); closeMobile(); }}
                className="text-left px-3 py-3 rounded-xl text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                {t.nav.pricing}
              </button>
              <div className="pt-3 flex flex-col sm:flex-row gap-2 border-t border-border mt-2">
                <Button variant="outline" size="sm" fullWidth>{t.nav.signIn}</Button>
                <Button size="sm" fullWidth>{t.nav.getStarted}</Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
