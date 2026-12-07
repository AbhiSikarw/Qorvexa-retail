import { QUALITY_FEATURES, QUALITY_PARAMETERS } from "@/data/commodities";
import { useTradeDesk } from "@/hooks/useTradeDesk";

export function QualityLogistics() {
  const { openTradeDesk } = useTradeDesk();

  return (
    <section className="section" id="quality">
      <div className="container quality-grid">
        <div>
          <span className="eyebrow">Standards &amp; Infrastructure</span>
          <h2>Quality Assurance from Farm Gate to Factory Floor</h2>
          <p className="section-lead">
            Agricultural trade depends on consistent specifications. Every batch handled by our
            trade desk undergoes standardized laboratory screening, digital weighment, and
            protected storage before dispatch.
          </p>
          <div className="feature-list feature-list-grid">
            {QUALITY_FEATURES.map((feature) => (
              <div className="feature-item" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="quality-card">
          <h3>Sample Quality &amp; Logistics Parameters</h3>
          <dl className="spec-list">
            {QUALITY_PARAMETERS.map((param) => (
              <div key={param.label}>
                <dt>{param.label}</dt>
                <dd>{param.value}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            className="btn btn-forest btn-full"
            onClick={() => openTradeDesk("buy")}
          >
            Speak with Our Trade Desk
          </button>
        </div>
      </div>
    </section>
  );
}
