import { useCallback, useEffect, useState } from "react";
import { TradeProvider } from "@/context/TradeContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { AboutInfoBand } from "@/components/info/AboutInfoBand";
import { CommodityCatalog } from "@/components/catalog/CommodityCatalog";
import { HowItWorks } from "@/components/workflow/HowItWorks";
import { QualityLogistics } from "@/components/quality/QualityLogistics";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { FaqSection } from "@/components/faq/FaqSection";
import { CompanyProfile } from "@/components/company/CompanyProfile";
import { TradeDesk } from "@/components/trade/TradeDesk";
import { InformationPage } from "@/components/pages/InformationPage";

export function App() {
  const [activePage, setActivePage] = useState(() =>
    window.location.hash === "#information" ? "info" : "home"
  );

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#information") {
        setActivePage("info");
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleNavigate = useCallback((page, sectionId) => {
    setActivePage(page);

    if (page === "info") {
      window.history.replaceState(null, "", "#information");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (sectionId && sectionId !== "top") {
      window.history.replaceState(null, "", `#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 40);
    } else {
      window.history.replaceState(null, "", "#top");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <TradeProvider>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header activePage={activePage} onNavigate={handleNavigate} />
      <main id="main-content">
        {activePage === "info" ? (
          <InformationPage onNavigateHome={(section) => handleNavigate("home", section)} />
        ) : (
          <>
            <Hero />
            <AboutInfoBand onOpenInfoPage={() => handleNavigate("info")} />
            <CommodityCatalog />
            <HowItWorks />
            <QualityLogistics />
            <ReviewsSection />
            <FaqSection />
            <CompanyProfile />
            <TradeDesk />
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </TradeProvider>
  );
}

export default App;
