import { ThemeToggle } from "../atoms/ThemeToggle";
import { LanguageSwitcher } from "../atoms/LanguageSwitcher";
import { useI18n } from "../../i18n";
import type { Page } from "../../types";

interface FooterProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (p: Page) => void;
}

export function Footer({ isDark, onToggleTheme, onNavigate }: FooterProps) {
  const { t } = useI18n();

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/[0.06]">
      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 xl:px-8 pt-12 sm:pt-14 pb-8 sm:pb-10">
        {/* Main grid: stacked on mobile, 2-col sm, 3-col md, 5-col lg+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10 mb-10 sm:mb-12">
          {/* Brand — full width mobile, 2-col sm, 2-col lg */}
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="flex items-center gap-1 mb-4">
              <span className="font-extrabold text-[1.1rem] xl:text-xl tracking-tight text-white leading-none">Bit</span>
              <span className="font-extrabold text-[1.1rem] xl:text-xl tracking-tight text-purple-400 leading-none">Genius</span>
            </div>
            <p className="text-sm leading-relaxed text-white/35 mb-5 max-w-xs">{t.footer.tagline}</p>
            <div className="flex items-center gap-2">
              <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
              <LanguageSwitcher light />
            </div>
          </div>

          {/* Product */}
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/25 mb-4">{t.footer.product}</div>
            <ul className="space-y-2.5">
              {t.footer.productLinks.map((l) => (
                <li key={l}>
                  <button onClick={() => onNavigate("platform")} className="text-sm text-white/40 hover:text-white transition-colors text-left">{l}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/25 mb-4">{t.footer.solutionsLabel}</div>
            <ul className="space-y-2.5">
              {t.footer.solutionLinks.map((l) => (
                <li key={l}>
                  <button onClick={() => onNavigate("solutions")} className="text-sm text-white/40 hover:text-white transition-colors text-left">{l}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/25 mb-4">{t.footer.companyLabel}</div>
            <ul className="space-y-2.5">
              {t.footer.companyLinks.map((l) => (
                <li key={l}>
                  <button onClick={() => onNavigate("company")} className="text-sm text-white/40 hover:text-white transition-colors text-left">{l}</button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-xs text-white/25">{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 xl:gap-6">
            {t.footer.legal.map((l) => (
              <button key={l} className="text-xs text-white/25 hover:text-white/55 transition-colors">{l}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
