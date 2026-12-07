import { COMPANY_INFO } from "@/data/company";

export function Footer({ onNavigate }) {
  const handleHomeSection = (sectionId) => (event) => {
    event.preventDefault();
    onNavigate("home", sectionId);
  };

  const handleInfoPage = (event) => {
    event.preventDefault();
    onNavigate("info");
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <strong className="footer-brand">{COMPANY_INFO.brandName}</strong>
          <div className="footer-legal">{COMPANY_INFO.legalName}</div>
          <p>
            {COMPANY_INFO.registeredAddress} &bull; Email: {COMPANY_INFO.email} &bull; Mob:{" "}
            {COMPANY_INFO.phone}
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li>
              <a href="#commodities" onClick={handleHomeSection("commodities")}>
                Commodity Catalog
              </a>
            </li>
            <li>
              <a href="#how-it-works" onClick={handleHomeSection("how-it-works")}>
                How It Works
              </a>
            </li>
            <li>
              <a href="#reviews" onClick={handleHomeSection("reviews")}>
                Client Reviews
              </a>
            </li>
            <li>
              <a href="#information" onClick={handleInfoPage}>
                Company Information Page
              </a>
            </li>
            <li>
              <a href="#trade-desk" onClick={handleHomeSection("trade-desk")}>
                Buy / Sell Form
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Corporate Info</h4>
          <ul>
            <li>CIN: {COMPANY_INFO.cin}</li>
            <li>Incorporated: {COMPANY_INFO.incorporationDate}</li>
            <li>Grains, Pulses &amp; Oilseeds</li>
            <li>Spices &amp; Agri-Inputs</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          &copy; {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
        </span>
        <span>Agro-Commodity Trading Division</span>
      </div>
    </footer>
  );
}
