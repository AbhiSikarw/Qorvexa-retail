import { useTradeDesk } from "@/hooks/useTradeDesk";

export function RecentInquiries() {
  const { inquiries, clearInquiries } = useTradeDesk();

  if (inquiries.length === 0) {
    return null;
  }

  return (
    <div className="recent-inquiries" aria-label="Recent inquiries submitted in this browser">
      <div className="recent-header">
        <h3>Recent Inquiries ({inquiries.length})</h3>
        <button type="button" className="clear-btn" onClick={clearInquiries}>
          Clear History
        </button>
      </div>
      <div className="recent-list">
        {inquiries.slice(0, 3).map((item) => (
          <div className="recent-item" key={item.id}>
            <div>
              <strong>
                {item.id} &bull; {item.commodity}
              </strong>
              <span>
                {item.tradeMode === "buy" ? "Buy Quote" : "Sell Offer"} &bull; {item.quantity} MT
                &bull; {item.location}
              </span>
            </div>
            <span className={`tag ${item.tradeMode === "buy" ? "tag-buy" : "tag-sell"}`}>
              {item.tradeMode === "buy" ? "Buyer" : "Seller"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
