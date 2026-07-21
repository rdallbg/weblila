import { createContext, useContext, useState, useCallback, createElement, type ReactNode } from "react";
import type { Locale } from "../types";
import { en } from "./locales/en";
import { es } from "./locales/es";
import { ca } from "./locales/ca";
import { de } from "./locales/de";
import type { Translation } from "./locales/en";

// ─── REGISTRY ────────────────────────────────────────────────────────────────

const LOCALES: Record<Locale, Translation> = { en, es, ca, de };
const LOCALE_ORDER: Locale[] = ["en", "es", "ca", "de"];

function detectLocale(): Locale {
  try {
    const stored = localStorage.getItem("bitgenius_locale") as Locale | null;
    if (stored && LOCALE_ORDER.includes(stored)) return stored;
    const browser = navigator.language.slice(0, 2) as Locale;
    if (LOCALE_ORDER.includes(browser)) return browser;
  } catch {
    // localStorage unavailable
  }
  return "en";
}

// ─── CONTEXT ─────────────────────────────────────────────────────────────────

interface I18nContextValue {
  locale: Locale;
  t: Translation;
  setLocale: (l: Locale) => void;
  locales: { key: Locale; name: string; flag: string }[];
}

const I18nContext = createContext<I18nContextValue | null>(null);

// ─── PROVIDER ────────────────────────────────────────────────────────────────

interface I18nProviderProps {
  children: ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem("bitgenius_locale", l);
      document.documentElement.lang = l;
    } catch {
      // ignore
    }
  }, []);

  const value: I18nContextValue = {
    locale,
    t: LOCALES[locale],
    setLocale,
    locales: LOCALE_ORDER.map((key) => ({
      key,
      name: LOCALES[key].meta.name,
      flag: LOCALES[key].meta.flag,
    })),
  };

  // Use createElement to avoid JSX in a .ts file
  return createElement(I18nContext.Provider, { value }, children);
}

// ─── HOOK ────────────────────────────────────────────────────────────────────

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
