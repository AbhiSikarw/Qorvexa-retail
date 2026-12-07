import { COMPANY_INFO } from "@/data/company";
import { STATS } from "@/data/commodities";
import { SectionHeader } from "@/components/common/SectionHeader";

export function AboutInfoBand({ onOpenInfoPage }) {
  return (
    <section className="section section-about-info" id="about-info">
      <div className="container">
        <div className="about-info-top">
          <SectionHeader
            eyebrow="Company &amp; Trading Information"
            title={`${COMPANY_INFO.legalName} — Agro-Commodity Division`}
            description="We operate a transparent two-way agricultural marketplace: sourcing harvest lots directly from farmers and FPOs while supplying graded grains, pulses, oilseeds, spices, and inputs to commercial buyers."
          />
          <button type="button" className="btn btn-primary" onClick={onOpenInfoPage}>
            Full Company &amp; Director Profile &rarr;
          </button>
        </div>

        <div className="about-pillars-grid">
          <article className="pillar-card pillar-emerald">
            <span className="pillar-badge">01 &bull; Farm Sourcing</span>
            <h3>Direct Procurement Network</h3>
            <p>
              We buy directly from farmers, farmer-producer organizations (FPOs), and regional
              aggregators with fair moisture grading, digital weighbridge transparency, and prompt
              bank settlement.
            </p>
          </article>

          <article className="pillar-card pillar-amber">
            <span className="pillar-badge">02 &bull; Commercial Supply</span>
            <h3>Bulk Mill &amp; Export Dispatch</h3>
            <p>
              Flour mills, spice processors, feed manufacturers, and exporters source consistent
              multi-ton lots backed by pre-dispatch lab specs and flexible 25kg, 50kg, or bulk
              loading.
            </p>
          </article>

          <article className="pillar-card pillar-teal">
            <span className="pillar-badge">03 &bull; Governance</span>
            <h3>Verified Corporate Credentials</h3>
            <p>
              Registered in Gurgaon, Haryana (CIN: <strong>{COMPANY_INFO.cin}</strong>,
              incorporated <strong>{COMPANY_INFO.incorporationDate}</strong>), led by directors{" "}
              <strong>{COMPANY_INFO.directors[0].name}</strong> and{" "}
              <strong>{COMPANY_INFO.directors[1].name}</strong>.
            </p>
          </article>
        </div>

        <div className="about-stats-bar" aria-label="Trading performance highlights">
          {STATS.map((stat) => (
            <div className="about-stat-item" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
