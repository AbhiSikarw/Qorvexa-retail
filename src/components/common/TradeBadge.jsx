const TRADE_BADGE_MAP = {
  sell: { label: "Available to Buy", className: "tag-buy" },
  buy: { label: "Actively Buying", className: "tag-sell" },
  both: { label: "Buy & Sell", className: "tag-both" }
};

export function TradeBadge({ tradeSide }) {
  const badge = TRADE_BADGE_MAP[tradeSide] ?? TRADE_BADGE_MAP.both;
  return <span className={`tag ${badge.className}`}>{badge.label}</span>;
}
