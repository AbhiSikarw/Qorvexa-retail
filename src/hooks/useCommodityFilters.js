import { useMemo, useState } from "react";

const SORT_COMPARATORS = {
  featured: (a, b) => Number(b.featured) - Number(a.featured),
  "rate-asc": (a, b) => a.rateUsdPerMt - b.rateUsdPerMt,
  "rate-desc": (a, b) => b.rateUsdPerMt - a.rateUsdPerMt,
  "moq-asc": (a, b) => a.moqMt - b.moqMt,
  name: (a, b) => a.name.localeCompare(b.name)
};

export function useCommodityFilters(commodities) {
  const [category, setCategory] = useState("all");
  const [tradeSide, setTradeSide] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredCommodities = useMemo(() => {
    const query = search.trim().toLowerCase();
    const comparator = SORT_COMPARATORS[sortBy] || SORT_COMPARATORS.featured;

    return commodities
      .filter((item) => {
        const matchesCategory = category === "all" || item.category === category;
        const matchesSide =
          tradeSide === "all" || item.tradeSide === tradeSide || item.tradeSide === "both";
        const matchesSearch =
          !query ||
          item.name.toLowerCase().includes(query) ||
          item.categoryLabel.toLowerCase().includes(query) ||
          item.specs.toLowerCase().includes(query) ||
          item.origin.toLowerCase().includes(query);

        return matchesCategory && matchesSide && matchesSearch;
      })
      .sort(comparator);
  }, [commodities, category, tradeSide, search, sortBy]);

  const resetFilters = () => {
    setCategory("all");
    setTradeSide("all");
    setSearch("");
    setSortBy("featured");
  };

  return {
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
  };
}
