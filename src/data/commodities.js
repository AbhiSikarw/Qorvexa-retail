export const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "grains", label: "Grains & Cereals" },
  { id: "pulses", label: "Pulses & Lentils" },
  { id: "oilseeds", label: "Oilseeds" },
  { id: "spices", label: "Spices" },
  { id: "inputs", label: "Agri-Inputs" }
];

export const PACKAGING_OPTIONS = [
  "50kg PP Bags",
  "25kg PP Bags",
  "Jute Bags",
  "Loose Bulk",
  "Jumbo Bags (1 MT)"
];

export const COMMODITIES = [
  {
    id: "wheat-milling",
    name: "Milling Wheat (Grade A)",
    category: "grains",
    categoryLabel: "Grains & Cereals",
    tradeSide: "both",
    image: "/images/commodities/wheat-milling.jpg",
    imageAlt: "Golden Grade-A milling wheat grains and ripe wheat stalks",
    specs: "Clean machine-graded grain ideal for commercial flour mills and bulk supply.",
    moisture: "≤ 12%",
    gradeSpec: "Protein 11.5%+",
    moqMt: 10,
    rateUsdPerMt: 285,
    origin: "Regional Grain Belt",
    featured: true
  },
  {
    id: "basmati-rice",
    name: "1121 Basmati Rice",
    category: "grains",
    categoryLabel: "Grains & Cereals",
    tradeSide: "sell",
    image: "/images/commodities/basmati-rice.jpg",
    imageAlt: "Long-grain white 1121 Basmati rice in a wooden scoop",
    specs: "Aged crop, sortex-cleaned extra-long slender grains for wholesale and export.",
    moisture: "≤ 12.5%",
    gradeSpec: "8.3mm+ Length",
    moqMt: 5,
    rateUsdPerMt: 1180,
    origin: "Northern Irrigated Plains",
    featured: true
  },
  {
    id: "yellow-maize",
    name: "Yellow Maize (Feed & Starch)",
    category: "grains",
    categoryLabel: "Grains & Cereals",
    tradeSide: "both",
    image: "/images/commodities/yellow-maize.jpg",
    imageAlt: "Bright yellow maize kernels and fresh corn cobs",
    specs: "Aflatoxin-screened, low breakage yellow corn for feed mills and starch plants.",
    moisture: "≤ 14%",
    gradeSpec: "Admixture < 1%",
    moqMt: 15,
    rateUsdPerMt: 240,
    origin: "Partner FPO Clusters",
    featured: true
  },
  {
    id: "kabuli-chickpeas",
    name: "Kabuli Chickpeas (10mm / 12mm)",
    category: "pulses",
    categoryLabel: "Pulses & Lentils",
    tradeSide: "both",
    image: "/images/commodities/kabuli-chickpeas.jpg",
    imageAlt: "Plump cream-colored Kabuli chickpeas in a woven basket",
    specs: "Uniform bold count, zero weevil damage, clean machine-sorted pulse lots.",
    moisture: "≤ 11.5%",
    gradeSpec: "10mm / 12mm Bold",
    moqMt: 5,
    rateUsdPerMt: 940,
    origin: "Central Highlands",
    featured: false
  },
  {
    id: "red-lentils",
    name: "Red Lentils (Split & Whole)",
    category: "pulses",
    categoryLabel: "Pulses & Lentils",
    tradeSide: "sell",
    image: "/images/commodities/red-lentils.jpg",
    imageAlt: "Vibrant orange-red lentils in a rustic wooden bowl",
    specs: "Bright natural finish, double-cleaned and packed in 25kg / 50kg PP bags.",
    moisture: "≤ 12%",
    gradeSpec: "Purity ≥ 99%",
    moqMt: 5,
    rateUsdPerMt: 820,
    origin: "Verified Millers",
    featured: false
  },
  {
    id: "non-gmo-soybean",
    name: "Non-GMO Soybean",
    category: "oilseeds",
    categoryLabel: "Oilseeds",
    tradeSide: "buy",
    image: "/images/commodities/non-gmo-soybean.jpg",
    imageAlt: "Clean golden non-GMO soybeans with fresh green pods",
    specs: "Direct farm procurement of clean, high-oil non-GMO soybean harvest lots.",
    moisture: "≤ 11%",
    gradeSpec: "Oil 18.5%+",
    moqMt: 10,
    rateUsdPerMt: 510,
    origin: "Direct Farm Procurement",
    featured: true
  },
  {
    id: "groundnut-kernels",
    name: "Bold Groundnut Kernels",
    category: "oilseeds",
    categoryLabel: "Oilseeds",
    tradeSide: "both",
    image: "/images/commodities/groundnut-kernels.jpg",
    imageAlt: "Bold raw shelled groundnut peanut kernels in a scoop",
    specs: "Hand-picked selected 40/50 & 50/60 counts in vacuum or jute packaging.",
    moisture: "≤ 8%",
    gradeSpec: "40/50 & 50/60 Count",
    moqMt: 5,
    rateUsdPerMt: 1260,
    origin: "Western Drylands",
    featured: false
  },
  {
    id: "turmeric-fingers",
    name: "Turmeric Fingers (High Curcumin)",
    category: "spices",
    categoryLabel: "Spices",
    tradeSide: "both",
    image: "/images/commodities/turmeric-fingers.jpg",
    imageAlt: "Golden-orange dried turmeric fingers and fresh turmeric slices",
    specs: "Sun-cured and double-polished high-curcumin fingers for spice processors.",
    moisture: "≤ 10%",
    gradeSpec: "Curcumin 3.5–5%",
    moqMt: 2,
    rateUsdPerMt: 1950,
    origin: "Southern Spice Belt",
    featured: false
  },
  {
    id: "cumin-seeds",
    name: "Cumin Seeds (99% Purity)",
    category: "spices",
    categoryLabel: "Spices",
    tradeSide: "sell",
    image: "/images/commodities/cumin-seeds.jpg",
    imageAlt: "Aromatic cumin seeds in a handcrafted wooden bowl",
    specs: "Machine-cleaned export quality bold aromatic cumin seed lots.",
    moisture: "≤ 9%",
    gradeSpec: "99% Purity",
    moqMt: 2,
    rateUsdPerMt: 3150,
    origin: "Arid Spice Farms",
    featured: false
  },
  {
    id: "soybean-meal",
    name: "De-Oiled Soybean Meal (46% Protein)",
    category: "inputs",
    categoryLabel: "Agri-Inputs",
    tradeSide: "sell",
    image: "/images/commodities/soybean-meal.jpg",
    imageAlt: "Golden-tan granulated de-oiled soybean meal feed",
    specs: "High-protein animal feed grade with uniform granulation and low fiber.",
    moisture: "≤ 11%",
    gradeSpec: "Protein 46%+",
    moqMt: 10,
    rateUsdPerMt: 460,
    origin: "Partner Extraction Units",
    featured: false
  },
  {
    id: "organic-compost",
    name: "Enriched Organic Soil Conditioner",
    category: "inputs",
    categoryLabel: "Agri-Inputs",
    tradeSide: "sell",
    image: "/images/commodities/organic-compost.jpg",
    imageAlt: "Rich dark organic compost soil conditioner with a green sprout",
    specs: "Balanced organic carbon and micronutrients tailored for commercial farms.",
    moisture: "≤ 22%",
    gradeSpec: "Organic Carbon+",
    moqMt: 5,
    rateUsdPerMt: 145,
    origin: "Regional Agro Plants",
    featured: false
  }
];

export const STATS = [
  { value: "45,000+ MT", label: "Annual Commodity Volume Traded" },
  { value: "650+", label: "Verified Farms, FPOs & Mill Partners" },
  { value: "6 Categories", label: "Grains, Pulses, Oilseeds, Spices & Inputs" },
  { value: "100% Tested", label: "Moisture, Purity & Grading Inspection" }
];

export const WORKFLOWS = {
  buyers: [
    {
      step: "01",
      title: "Specify Commodity & Grade",
      description:
        "Share your required commodity, moisture/purity tolerance, packaging format, and target delivery location or port."
    },
    {
      step: "02",
      title: "Receive Quote & Lab Report",
      description:
        "Our trade desk provides competitive spot or contract pricing along with pre-dispatch sample analysis and weight verification."
    },
    {
      step: "03",
      title: "Confirm & Track Dispatch",
      description:
        "Lock in your lot with clear payment terms and receive scheduled truck or container delivery backed by transit documentation."
    }
  ],
  sellers: [
    {
      step: "01",
      title: "Submit Harvest / Stock Offer",
      description:
        "Tell us the commodity variety, available tonnage, storage location, and expected price using our supplier inquiry form."
    },
    {
      step: "02",
      title: "Quality Inspection & Fair Offer",
      description:
        "Our field quality team checks moisture, grain size, and foreign matter to confirm a transparent grade-based procurement rate."
    },
    {
      step: "03",
      title: "Pickup & Fast Settlement",
      description:
        "We coordinate weighbridge loading and transport from your farm gate or warehouse, with prompt bank settlement upon receipt."
    }
  ]
};

export const QUALITY_FEATURES = [
  {
    title: "Certified Moisture & Purity Lab",
    description:
      "Every incoming and outgoing lot is screened for moisture percentage, damaged or discolored kernels, foreign matter, and oil/curcumin/protein content."
  },
  {
    title: "Automated Cleaning, Sorting & Grading",
    description:
      "Partner sortex, destoner, and gravity-separator mills ensure uniform grain size, bright natural finish, and consistent export-grade specifications."
  },
  {
    title: "Scientific Warehousing & Fumigation",
    description:
      "Clean, moisture-controlled dry warehouses with palletized stacking, pest monitoring, and periodic ventilation to preserve crop freshness."
  },
  {
    title: "Multi-Format Packaging & Bulk Handling",
    description:
      "Available in 25 kg / 50 kg PP or jute bags, 1 MT jumbo FIBC totes, vacuum packs, or loose bulk tippers tailored to buyer requirements."
  },
  {
    title: "Digital Weighbridge & Lot Traceability",
    description:
      "Electronic weighbridge slips, batch tagging, and origin records provide transparent weight verification for both farmers and commercial buyers."
  },
  {
    title: "Pan-Regional & Port-Bound Logistics",
    description:
      "Dedicated fleet partners coordinate farm-gate pickups, factory deliveries, and container stuffing with GPS-tracked transit updates."
  }
];

export const QUALITY_PARAMETERS = [
  { label: "Grain Moisture", value: "11.5% – 14.0% max" },
  { label: "Foreign Matter", value: "≤ 0.5% – 1.0%" },
  { label: "Broken / Damaged Kernels", value: "≤ 1.5% – 2.0%" },
  { label: "Residue & Aflatoxin", value: "Screened per food/feed norms" },
  { label: "Minimum Order (Bulk)", value: "2 MT – 15 MT+" },
  { label: "Packaging Options", value: "25kg / 50kg / Jumbo / Loose" },
  { label: "Weighment Standard", value: "Certified Digital Weighbridge" },
  { label: "Inspection", value: "In-house + SGS / 3rd-party on request" }
];
