import { motion, AnimatePresence } from "motion/react";
import { I18nProvider } from "../i18n";
import { Header } from "../components/organisms/Header";
import { Footer } from "../components/organisms/Footer";
import { HomePage } from "../pages/HomePage";
import { PlatformPage } from "../pages/PlatformPage";
import { SolutionsPage } from "../pages/SolutionsPage";
import { PricingPage } from "../pages/PricingPage";
import { CompanyPage } from "../pages/CompanyPage";
import { useTheme } from "../hooks/theme/useTheme";
import { useNavigation } from "../hooks/navigation/useNavigation";

function AppShell() {
  const { isDark, toggleTheme } = useTheme();
  const { page, navigate } = useNavigation("home");

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Header
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
        currentPage={page}
      />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {page === "home"      && <HomePage     onNavigate={navigate} />}
            {page === "platform"  && <PlatformPage onNavigate={navigate} />}
            {page === "solutions" && <SolutionsPage onNavigate={navigate} />}
            {page === "pricing"   && <PricingPage  onNavigate={navigate} />}
            {page === "company"   && <CompanyPage  onNavigate={navigate} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
      />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppShell />
    </I18nProvider>
  );
}
