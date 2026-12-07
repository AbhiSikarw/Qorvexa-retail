import { createContext, useCallback, useMemo, useState } from "react";
import {
  clearSavedInquiries,
  getSavedInquiries,
  listCommodities,
  submitTradeInquiry
} from "@/services/tradeService";

export const TradeContext = createContext(null);

export function TradeProvider({ children }) {
  const commodities = useMemo(() => listCommodities(), []);
  const [tradeMode, setTradeMode] = useState("buy");
  const [selectedCommodity, setSelectedCommodity] = useState(
    commodities[0]?.name ?? "Milling Wheat (Grade A)"
  );
  const [inquiries, setInquiries] = useState(() => getSavedInquiries());
  const [latestInquiry, setLatestInquiry] = useState(null);

  const openTradeDesk = useCallback((mode, commodityName) => {
    setTradeMode(mode === "sell" ? "sell" : "buy");
    if (commodityName) {
      setSelectedCommodity(commodityName);
    }
    setLatestInquiry(null);

    const target = document.getElementById("trade-desk");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const createInquiry = useCallback((payload) => {
    const { inquiry, inquiries: updatedList } = submitTradeInquiry(payload);
    setInquiries(updatedList);
    setLatestInquiry(inquiry);
    return inquiry;
  }, []);

  const resetLatestInquiry = useCallback(() => {
    setLatestInquiry(null);
  }, []);

  const clearInquiries = useCallback(() => {
    setInquiries(clearSavedInquiries());
  }, []);

  const value = useMemo(
    () => ({
      commodities,
      tradeMode,
      setTradeMode,
      selectedCommodity,
      setSelectedCommodity,
      inquiries,
      latestInquiry,
      openTradeDesk,
      createInquiry,
      resetLatestInquiry,
      clearInquiries
    }),
    [
      commodities,
      tradeMode,
      selectedCommodity,
      inquiries,
      latestInquiry,
      openTradeDesk,
      createInquiry,
      resetLatestInquiry,
      clearInquiries
    ]
  );

  return <TradeContext.Provider value={value}>{children}</TradeContext.Provider>;
}
