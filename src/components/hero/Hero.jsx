import { useTradeDesk } from "@/hooks/useTradeDesk";

const HERO_HIGHLIGHTS = [
  {
    tag: "Buy From Us",
    title: "Graded Bulk Commodities",
    detail: "Wheat, Basmati rice, maize, pulses, oilseeds, spices & agri-inputs ready for dispatch."
  },
  {
    tag: "Sell To Us",
    title: "Direct Farm & FPO Procurement",
    detail: "Fair moisture-based grading, digital weighbridge checks, and prompt bank settlement."
  },
  {
    tag: "Quality & Logistics",
    title: "Lab-Tested & Pan-Regional Delivery",
    detail: "Every lot screened for moisture & purity with 25kg, 50kg, jumbo, or loose bulk loading."
  }
];

export function Hero() {
  const { openTradeDesk } = useTradeDesk();

  return (
    <section className="hero">
      <div className="container hero-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <span className="hero-kicker">Farm-to-Market Agro Trading</span>
            <h1>Direct Farm-to-Market Buying &amp; Selling of Quality Agro Commodities.</h1>
            <p className="hero-subtitle">
              Connecting farmers, FPOs, millers, and commercial buyers with transparent grading,
              competitive daily rates, and reliable end-to-end logistics across grains, pulses,
              oilseeds, spices, and farm inputs.
            </p>
            <div className="hero-actions">
              <a href="#commodities" className="btn btn-primary">
                Browse Commodities
              </a>
              <button
                type="button"
                className="btn btn-glass"
                onClick={() => openTradeDesk("sell")}
              >
                Sell Your Produce
              </button>
            </div>
          </div>

          <div className="hero-info-stack" aria-label="Key trading highlights">
            {HERO_HIGHLIGHTS.map((item) => (
              <div className="hero-info-strip" key={item.tag}>
                <span className="hero-info-tag">{item.tag}</span>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-bottom-bar">
          <div className="hero-pills" aria-label="Core assurances">
            <span className="hero-pill">Lab-Verified Moisture &amp; Purity</span>
            <span className="hero-pill">2 MT to 25+ MT Bulk Lots</span>
            <span className="hero-pill">Spot &amp; Contract Supply</span>
          </div>
          <a href="#about-info" className="hero-scroll-cue">
            Company &amp; Trade Information &darr;
          </a>
        </div>
      </div>
    </section>
  );
}
