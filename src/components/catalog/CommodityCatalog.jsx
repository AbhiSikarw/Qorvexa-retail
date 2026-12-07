import { useMemo } from "react";
import { CATEGORIES } from "@/data/commodities";
import { useCommodityFilters } from "@/hooks/useCommodityFilters";
import { useTradeDesk } from "@/hooks/useTradeDesk";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CommodityCard } from "@/components/catalog/CommodityCard";

export function CommodityCatalog() {
  const { commodities, openTradeDesk } = useTradeDesk();
  const {
    category,
    setCategory,
    tradeSide,
    setTradeSide,
    search,
    setSearch,
    sortBy,
    setSortBy,
    filteredCommodities,
    resetFilters
  } = useCommodityFilters(commodities);

  const counts = useMemo(() => {
    const byCategory = { all: commodities.length };
    let sellingCount = 0;
    let buyingCount = 0;

    commodities.forEach((item) => {
      byCategory[item.category] = (byCategory[item.category] || 0) + 1;
      if (item.tradeSide === "sell" || item.tradeSide === "both") sellingCount += 1;
      if (item.tradeSide === "buy" || item.tradeSide === "both") buyingCount += 1;
    });

    return { byCategory, sellingCount, buyingCount };
  }, [commodities]);

  return (
    <section className="section section-catalog" id="commodities">
      <div className="container">
        <div className="catalog-top-row">
          <SectionHeader
            eyebrow="Commodity Catalog"
            title="What We Buy & Sell"
            description="Explore quality-graded grains, pulses, oilseeds, spices, and agri-inputs. Filter by category or trade direction and request an instant quote or submit your harvest lot."
          />

          <div className="catalog-summary-pills" aria-label="Trade desk availability">
            <button
              type="button"
              className={`summary-pill pill-sell ${tradeSide === "sell" ? "selected" : ""}`}
              onClick={() => setTradeSide(tradeSide === "sell" ? "all" : "sell")}
            >
              <strong>{counts.sellingCount} Lots</strong>
              <span>Available to Buy</span>
            </button>
            <button
              type="button"
              className={`summary-pill pill-buy ${tradeSide === "buy" ? "selected" : ""}`}
              onClick={() => setTradeSide(tradeSide === "buy" ? "all" : "buy")}
            >
              <strong>{counts.buyingCount} Lots</strong>
              <span>Actively Sourcing</span>
            </button>
          </div>
        </div>

        <div className="catalog-controls">
          <div className="category-tabs" role="tablist" aria-label="Commodity categories">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                className={`filter-btn ${category === cat.id ? "active" : ""}`}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label} ({counts.byCategory[cat.id] || 0})
              </button>
            ))}
          </div>

          <div className="search-and-side">
            <label className="visually-hidden" htmlFor="trade-side-filter">
              Filter by trade direction
            </label>
            <select
              id="trade-side-filter"
              className="select-input"
              value={tradeSide}
              onChange={(e) => setTradeSide(e.target.value)}
            >
              <option value="all">All Trade Types</option>
              <option value="sell">Available to Buy (We Sell)</option>
              <option value="buy">Actively Sourcing (We Buy)</option>
            </select>

            <label className="visually-hidden" htmlFor="commodity-sort">
              Sort commodities
            </label>
            <select
              id="commodity-sort"
              className="select-input"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Sort: Featured</option>
              <option value="rate-asc">Rate: Low to High</option>
              <option value="rate-desc">Rate: High to Low</option>
              <option value="moq-asc">Min. Lot: Lowest First</option>
              <option value="name">Name: A to Z</option>
            </select>

            <label className="visually-hidden" htmlFor="commodity-search">
              Search commodities
            </label>
            <input
              type="search"
              id="commodity-search"
              className="search-input"
              placeholder="Search wheat, soybean, turmeric..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="catalog-meta">
          <span>
            Showing <strong>{filteredCommodities.length}</strong> of{" "}
            <strong>{commodities.length}</strong> commodities
          </span>
          {(category !== "all" || tradeSide !== "all" || search) && (
            <button type="button" className="link-btn" onClick={resetFilters}>
              Reset filters
            </button>
          )}
        </div>

        {filteredCommodities.length > 0 ? (
          <div className="commodity-grid" aria-live="polite">
            {filteredCommodities.map((commodity) => (
              <CommodityCard key={commodity.id} commodity={commodity} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No commodities match your current filter criteria.</p>
            <button type="button" className="btn btn-secondary" onClick={resetFilters}>
              Clear All Filters
            </button>
          </div>
        )}

        <div className="catalog-showcase-banner">
          <div className="catalog-showcase-copy">
            <span className="eyebrow eyebrow-light">Custom &amp; Contract Lots</span>
            <h3>Need a Custom Grade, Variety, or Seasonal Bulk Contract?</h3>
            <p>
              Whether you are sourcing specialized export lots or selling multi-ton harvest stock,
              our trade desk arranges custom lab specs, packaging, and scheduled dispatch.
            </p>
            <div className="catalog-cta-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => openTradeDesk("buy", "Other Agro Commodity")}
              >
                Request Custom Buy Quote
              </button>
              <button
                type="button"
                className="btn btn-glass"
                onClick={() => openTradeDesk("sell", "Other Agro Commodity")}
              >
                Offer Harvest Stock
              </button>
            </div>
          </div>

          <div className="catalog-showcase-gallery" aria-label="Featured agro commodities">
            <div className="showcase-photo-tile">
              <img src="/images/commodities/wheat-milling.jpg" alt="Milling Wheat" loading="lazy" />
              <span>Grains &amp; Wheat</span>
            </div>
            <div className="showcase-photo-tile">
              <img src="/images/commodities/basmati-rice.jpg" alt="1121 Basmati Rice" loading="lazy" />
              <span>Basmati Rice</span>
            </div>
            <div className="showcase-photo-tile">
              <img src="/images/commodities/turmeric-fingers.jpg" alt="Turmeric Fingers" loading="lazy" />
              <span>Spices &amp; Turmeric</span>
            </div>
            <div className="showcase-photo-tile">
              <img src="/images/commodities/kabuli-chickpeas.jpg" alt="Kabuli Chickpeas" loading="lazy" />
              <span>Pulses &amp; Chickpeas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
