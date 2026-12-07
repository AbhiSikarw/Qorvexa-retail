import { TradeBadge } from "@/components/common/TradeBadge";
import { useTradeDesk } from "@/hooks/useTradeDesk";

export function CommodityCard({ commodity }) {
  const { openTradeDesk } = useTradeDesk();

  return (
    <article className={`commodity-card cat-${commodity.category}`}>
      <div className="card-media">
        <img
          src={commodity.image}
          alt={commodity.imageAlt}
          loading="lazy"
          className="card-img"
        />
        <div className="card-media-overlay" />
        <div className="card-media-top">
          <span className="card-category-pill">{commodity.categoryLabel}</span>
          <TradeBadge tradeSide={commodity.tradeSide} />
        </div>
        <span className="card-origin-pill">{commodity.origin}</span>
      </div>

      <div className="card-body">
        <div>
          <h3>{commodity.name}</h3>
          <p className="card-specs">{commodity.specs}</p>

          <div className="card-spec-chips">
            <span className="spec-chip">Moisture: {commodity.moisture}</span>
            <span className="spec-chip">{commodity.gradeSpec}</span>
          </div>
        </div>

        <div className="card-details">
          <div>
            <span>Indicative Rate</span>
            <strong>${commodity.rateUsdPerMt.toLocaleString()} / MT</strong>
          </div>
          <div>
            <span>Min. Lot Size</span>
            <strong>{commodity.moqMt} MT</strong>
          </div>
        </div>

        <div className="card-actions">
          {commodity.tradeSide !== "buy" && (
            <button
              type="button"
              className="card-btn"
              onClick={() => openTradeDesk("buy", commodity.name)}
            >
              Buy Quote
            </button>
          )}
          {commodity.tradeSide !== "sell" && (
            <button
              type="button"
              className="card-btn card-btn-outline"
              onClick={() => openTradeDesk("sell", commodity.name)}
            >
              Sell Stock
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
