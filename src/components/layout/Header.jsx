import { useState } from "react";
import { COMPANY_INFO } from "@/data/company";
import { useTradeDesk } from "@/hooks/useTradeDesk";

export function Header({ activePage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { inquiries } = useTradeDesk();

  const closeMenu = () => setMenuOpen(false);

  const handleHomeSection = (sectionId) => (event) => {
    event.preventDefault();
    closeMenu();
    onNavigate("home", sectionId);
  };

  const handleInfoPage = (event) => {
    event.preventDefault();
    closeMenu();
    onNavigate("info");
  };

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a
          href="#top"
          className="brand"
          aria-label={`${COMPANY_INFO.legalName} Home`}
          onClick={handleHomeSection("top")}
        >
          <span className="brand-mark-enhanced" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="badgeBg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0a3b22" />
                  <stop offset="60%" stopColor="#156c42" />
                  <stop offset="100%" stopColor="#0e7490" />
                </linearGradient>
                <linearGradient id="goldRing" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffe082" />
                  <stop offset="50%" stopColor="#ffb703" />
                  <stop offset="100%" stopColor="#ea7317" />
                </linearGradient>
                <linearGradient id="leafGrad" x1="20" y1="18" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#a7f3d0" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <circle cx="32" cy="32" r="29" fill="url(#badgeBg)" stroke="url(#goldRing)" strokeWidth="2.8" />
              <circle cx="32" cy="32" r="24" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1" />
              <circle cx="32" cy="23" r="8.5" fill="url(#goldRing)" fillOpacity="0.28" />
              <path
                d="M17 42.5C21.8 39 26.8 37.5 32 37.5C37.2 37.5 42.2 39 47 42.5"
                stroke="#6ee7b7"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M21 47.5C24.6 45.2 28.2 44.2 32 44.2C35.8 44.2 39.4 45.2 43 47.5"
                stroke="#ffd166"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path d="M32 41.5V17" stroke="url(#goldRing)" strokeWidth="2.6" strokeLinecap="round" />
              <path
                d="M32 33C26.2 32.8 22 29.2 21.5 23.6C26.8 23.6 31 27 32 33Z"
                fill="url(#goldRing)"
              />
              <path
                d="M32 28C37.8 27.8 42 24.2 42.5 18.6C37.2 18.6 33 22 32 28Z"
                fill="url(#leafGrad)"
              />
              <path
                d="M32 22.5C28 22.2 25 19.6 24.6 15.6C28.4 15.6 31.2 18 32 22.5Z"
                fill="#fff3b0"
              />
              <circle cx="32" cy="14.5" r="2.5" fill="#ffd166" />
            </svg>
          </span>

          <span className="brand-wordmark">
            <strong>QORVEXA</strong>
            <span>RETAIL PRIVATE LIMITED</span>
          </span>
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`primary-nav ${menuOpen ? "open" : ""}`}
          id="primary-nav"
          aria-label="Main navigation"
        >
          <a
            href="#top"
            className={activePage === "home" ? "nav-active" : ""}
            onClick={handleHomeSection("top")}
          >
            Home
          </a>
          <a href="#about-info" onClick={handleHomeSection("about-info")}>
            About
          </a>
          <a href="#commodities" onClick={handleHomeSection("commodities")}>
            Commodities
          </a>
          <a href="#how-it-works" onClick={handleHomeSection("how-it-works")}>
            How It Works
          </a>
          <a href="#reviews" onClick={handleHomeSection("reviews")}>
            Reviews
          </a>
          <a href="#faq" onClick={handleHomeSection("faq")}>
            FAQ
          </a>
          <a
            href="#information"
            className={activePage === "info" ? "nav-active" : ""}
            onClick={handleInfoPage}
          >
            Company
          </a>
          <a href="#trade-desk" className="nav-cta" onClick={handleHomeSection("trade-desk")}>
            Buy / Sell Inquiry
            {inquiries.length > 0 && (
              <span className="nav-count" title="Logged inquiries">
                {inquiries.length}
              </span>
            )}
          </a>
        </nav>
      </div>
    </header>
  );
}
