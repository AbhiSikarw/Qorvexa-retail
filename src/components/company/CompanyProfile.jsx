import { COMPANY_INFO } from "@/data/company";
import { SectionHeader } from "@/components/common/SectionHeader";

export function CompanyProfile() {
  return (
    <section className="section section-corporate" id="company-profile">
      <div className="container">
        <SectionHeader
          eyebrow="Corporate Identity &amp; Leadership"
          title={COMPANY_INFO.legalName}
          description="Registered corporate details, office locations, and board of directors operating our agricultural commodity trading platform."
        />

        <div className="company-layout">
          <div className="company-card">
            <div className="company-card-head">
              <div>
                <h3>Company Registration &amp; Offices</h3>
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
              {COMPANY_INFO.gstNumber && (
                <div className="meta-box">
                  <span>Company GST Number</span>
                  <strong>{COMPANY_INFO.gstNumber}</strong>
                </div>
              )}
              {COMPANY_INFO.pan && (
                <div className="meta-box">
                  <span>Company PAN</span>
                  <strong>{COMPANY_INFO.pan}</strong>
                </div>
              )}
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
  );
}
