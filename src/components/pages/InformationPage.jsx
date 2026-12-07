import { COMPANY_INFO } from "@/data/company";
import { CATEGORIES, QUALITY_FEATURES, QUALITY_PARAMETERS } from "@/data/commodities";
import { useTradeDesk } from "@/hooks/useTradeDesk";
import { SectionHeader } from "@/components/common/SectionHeader";

export function InformationPage({ onNavigateHome }) {
  const { openTradeDesk } = useTradeDesk();

  const handleOpenTradeDesk = (mode) => {
    onNavigateHome("trade-desk");
    setTimeout(() => openTradeDesk(mode), 60);
  };

  return (
    <div className="info-page">
      <section className="info-banner">
        <div className="container">
          <span className="eyebrow eyebrow-light">Corporate &amp; Trading Information</span>
          <h1>{COMPANY_INFO.legalName}</h1>
          <p className="info-banner-sub">
            Complete company profile, registration credentials, board of directors, quality
            protocols, and trading operations for our agricultural commodity business.
          </p>
          <div className="info-banner-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleOpenTradeDesk("buy")}
            >
              Request Buyer Quote
            </button>
            <button
              type="button"
              className="btn btn-glass"
              onClick={() => handleOpenTradeDesk("sell")}
            >
              Sell Your Produce
            </button>
            <button
              type="button"
              className="btn btn-glass"
              onClick={() => onNavigateHome("commodities")}
            >
              View Commodity Catalog
            </button>
          </div>
        </div>
      </section>

      <section className="section section-corporate" id="company-details">
        <div className="container">
          <SectionHeader
            eyebrow="Official Registration"
            title="Company Profile &amp; Office Locations"
            description="Verified corporate identity, incorporation record, registered office, and leadership directory."
          />

          <div className="company-layout">
            <div className="company-card">
              <div className="company-card-head">
                <div>
                  <h3>Corporate Registration</h3>
                </div>
                <span className="cin-pill">CIN: {COMPANY_INFO.cin}</span>
              </div>

              <div className="company-meta-grid">
                <div className="meta-box">
                  <span>Company Name</span>
                  <strong>{COMPANY_INFO.legalName}</strong>
                </div>
                <div className="meta-box">
                  <span>Date of Incorporation</span>
                  <strong>{COMPANY_INFO.incorporationDate}</strong>
                </div>
                <div className="meta-box">
                  <span>Official Email</span>
                  <strong>{COMPANY_INFO.email}</strong>
                </div>
                <div className="meta-box">
                  <span>Company CIN</span>
                  <strong>{COMPANY_INFO.cin}</strong>
                </div>
                <div className="meta-box">
                  <span>Contact Mobile</span>
                  <strong>{COMPANY_INFO.phone}</strong>
                </div>
                <div className="meta-box">
                  <span>Core Business</span>
                  <strong>Buy &amp; Sell of Agro Commodities</strong>
                </div>
                <div className="meta-box full">
                  <span>Registered Office Address</span>
                  <strong>{COMPANY_INFO.registeredAddress}</strong>
                </div>
                <div className="meta-box full">
                  <span>Branch Office Address</span>
                  <strong>{COMPANY_INFO.branchAddress}</strong>
                </div>
              </div>
            </div>

            <div className="directors-stack">
              {COMPANY_INFO.directors.map((director) => (
                <article className="director-card" key={director.din}>
                  <div className="director-head">
                    <h3>{director.name}</h3>
                    <span className="din-badge">DIN: {director.din}</span>
                  </div>
                  <div className="director-details">
                    <div>
                      Role: <strong>{director.role}</strong>
                    </div>
                    <div>
                      Mobile: <strong>{director.mobile}</strong>
                    </div>
                    <div>
                      Email: <strong>{director.email}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-info-verticals">
        <div className="container">
          <SectionHeader
            eyebrow="What We Trade &amp; How We Operate"
            title="Agro-Commodity Verticals &amp; Trade Policies"
            description="Structured procurement and commercial supply across primary agricultural categories."
            centered
          />

          <div className="info-cards-grid">
            <article className="info-feature-card">
              <h3>Core Commodity Verticals</h3>
              <ul className="info-list">
                {CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                  <li key={cat.id}>{cat.label}</li>
                ))}
              </ul>
            </article>

            <article className="info-feature-card accent-amber">
              <h3>Quality &amp; Inspection Standards</h3>
              <ul className="info-list">
                {QUALITY_PARAMETERS.map((param) => (
                  <li key={param.label}>
                    <strong>{param.label}:</strong> {param.value}
                  </li>
                ))}
              </ul>
            </article>

            <article className="info-feature-card accent-teal">
              <h3>Procurement &amp; Supply Commitments</h3>
              <ul className="info-list">
                {QUALITY_FEATURES.map((feat) => (
                  <li key={feat.title}>
                    <strong>{feat.title}:</strong> {feat.description}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
