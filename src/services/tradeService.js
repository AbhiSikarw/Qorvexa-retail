import { COMMODITIES } from "@/data/commodities";

const INQUIRIES_STORAGE_KEY = "agro_commodity_inquiries_v1";

/**
 * Service abstraction for commodity queries and inquiry persistence.
 * Replace local implementations with fetch() calls when connecting a backend API.
 */
export function listCommodities() {
  return COMMODITIES;
}

export function getSavedInquiries() {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function submitTradeInquiry(payload) {
  const inquiry = {
    id: `AC-${Math.floor(100000 + Math.random() * 900000)}`,
    createdAt: new Date().toISOString(),
    ...payload
  };

  const existing = getSavedInquiries();
  const updated = [inquiry, ...existing].slice(0, 10);

  try {
    window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }

  return { inquiry, inquiries: updated };
}

export function clearSavedInquiries() {
  try {
    window.localStorage.removeItem(INQUIRIES_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
  return [];
}
