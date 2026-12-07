import { useContext } from "react";
import { TradeContext } from "@/context/TradeContext";

export function useTradeDesk() {
  const context = useContext(TradeContext);
  if (!context) {
    throw new Error("useTradeDesk must be used within a TradeProvider");
  }
  return context;
}
