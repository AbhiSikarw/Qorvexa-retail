import { useState } from "react";
import { PACKAGING_OPTIONS } from "@/data/commodities";
import { COMPANY_INFO } from "@/data/company";
import { useTradeDesk } from "@/hooks/useTradeDesk";
import { RecentInquiries } from "@/components/trade/RecentInquiries";

const INITIAL_FORM = {
  fullName: "",
  contactInfo: "",
  quantity: "",
  location: "",
  packaging: PACKAGING_OPTIONS[0],
  notes: ""
};

export function TradeDesk() {
  const {
    commodities,
    tradeMode,
    setTradeMode,
    selectedCommodity,
    setSelectedCommodity,
    latestInquiry,
    createInquiry,
    resetLatestInquiry
  } = useTradeDesk();

  const [formState, setFormState] = useState(INITIAL_FORM);
  const [error, setError] = useState("");

  const isBuy = tradeMode === "buy";

  const handleFieldChange = (field) => (event) => {
    setFormState((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    const fullName = formState.fullName.trim();
    const contactInfo = formState.contactInfo.trim();
    const location = formState.location.trim();
    const quantity = Number(formState.quantity);

    if (!fullName || !contactInfo || !location || !quantity || quantity <= 0) {
      setError("Please complete all required fields and enter a valid quantity in metric tons.");
      return;
    }

    createInquiry({
      tradeMode,
      fullName,
      contactInfo,
      commodity: selectedCommodity,
      quantity,
      location,
      packaging: formState.packaging,
      notes: formState.notes.trim()
    });
  };

  const handleReset = () => {
    setFormState(INITIAL_FORM);
    setError("");
    resetLatestInquiry();
  };

  return (
    <section className="section section-dark" id="trade-desk">
      <div className="container trade-grid">
        <div className="trade-info">
          <span className="eyebrow eyebrow-light">Direct Trade Desk</span>
          <h2>Request a Quote or Sell Your Commodities</h2>
          <p>
            Select whether you want to <strong>buy from us</strong> or <strong>sell to us</strong>.
            Our team at <strong>{COMPANY_INFO.legalName}</strong> responds with current rates,
            availability, and inspection schedules.
          </p>

          <div className="contact-cards">
            <div className="contact-pill">
              <strong>Company &amp; CIN</strong>
              <span>
                {COMPANY_INFO.legalName} &bull; {COMPANY_INFO.cin}
              </span>
            </div>
            <div className="contact-pill">
              <strong>Email &amp; Mobile</strong>
              <span>
                {COMPANY_INFO.email} &bull; {COMPANY_INFO.phone}
              </span>
            </div>
            <div className="contact-pill">
              <strong>Registered &amp; Branch Office</strong>
              <span>{COMPANY_INFO.registeredAddress}</span>
            </div>
          </div>

          <RecentInquiries />
        </div>

        <div className="form-card">
          <div className="mode-toggle" role="tablist" aria-label="Inquiry mode">
            <button
              type="button"
              role="tab"
              aria-selected={isBuy}
              className={`mode-btn ${isBuy ? "active" : ""}`}
              onClick={() => setTradeMode("buy")}
            >
              I Want to Buy
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isBuy}
              className={`mode-btn ${!isBuy ? "active" : ""}`}
              onClick={() => setTradeMode("sell")}
            >
              I Want to Sell
            </button>
          </div>

          {!latestInquiry ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="full-name">Full Name / Company *</label>
                  <input
                    type="text"
                    id="full-name"
                    placeholder="e.g., Green Valley Mills"
                    value={formState.fullName}
                    onChange={handleFieldChange("fullName")}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-info">Phone or Email *</label>
                  <input
                    type="text"
                    id="contact-info"
                    placeholder="e.g., +91 98100-00000 or name@company.com"
                    value={formState.contactInfo}
                    onChange={handleFieldChange("contactInfo")}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="commodity-select">Commodity *</label>
                  <select
                    id="commodity-select"
                    value={selectedCommodity}
                    onChange={(e) => setSelectedCommodity(e.target.value)}
                    required
                  >
                    {commodities.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                    <option value="Other Agro Commodity">
                      Other Agro Commodity (Specify in Notes)
                    </option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="quantity-input">Quantity (Metric Tons) *</label>
                  <input
                    type="number"
                    id="quantity-input"
                    min="1"
                    step="0.5"
                    placeholder="e.g., 25"
                    value={formState.quantity}
                    onChange={handleFieldChange("quantity")}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label htmlFor="location-input">
                    {isBuy ? "Delivery Location *" : "Pickup / Farm Location *"}
                  </label>
                  <input
                    type="text"
                    id="location-input"
                    placeholder="City / Port / Warehouse"
                    value={formState.location}
                    onChange={handleFieldChange("location")}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="packaging-select">Packaging / Form</label>
                  <select
                    id="packaging-select"
                    value={formState.packaging}
                    onChange={handleFieldChange("packaging")}
                  >
                    {PACKAGING_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="notes-input">Specifications / Target Price / Timeline</label>
                <textarea
                  id="notes-input"
                  rows="3"
                  placeholder="Share grade requirements, moisture limit, or expected pickup/delivery date..."
                  value={formState.notes}
                  onChange={handleFieldChange("notes")}
                />
              </div>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="btn btn-forest btn-full">
                {isBuy ? "Request Buyer Quote" : "Submit Supplier Offer"}
              </button>
            </form>
          ) : (
            <div className="form-success" aria-live="polite">
              <div className="success-badge">Inquiry Recorded</div>
              <h3>Thank you! Your trade request is ready.</h3>
              <p>
                Reference <strong>{latestInquiry.id}</strong>: We have logged a{" "}
                {latestInquiry.tradeMode === "buy" ? "purchase inquiry" : "supplier stock offer"}{" "}
                from <strong>{latestInquiry.fullName}</strong> for{" "}
                <strong>{latestInquiry.quantity} MT</strong> of{" "}
                <strong>{latestInquiry.commodity}</strong> ({latestInquiry.packaging}) at{" "}
                {latestInquiry.location}. Our trade desk will reach out via{" "}
                {latestInquiry.contactInfo}.
              </p>
              <button type="button" className="btn btn-secondary" onClick={handleReset}>
                Submit Another Inquiry
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
