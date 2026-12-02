export const MATERIAL_CATEGORIES = [
  "All",
  "Cement & Concrete",
  "Bricks & Blocks",
  "Sand & Aggregates",
  "Steel & Metal",
  "Wood & Timber",
  "Paint & Coating",
  "Tiles & Flooring",
  "Plumbing",
  "Electrical Supplies",
  "Doors & Windows",
];

export const MATERIALS = [
  {
    id: 1,
    name: "Semen Portland Premium 50kg",
    category: "Cement & Concrete",
    price: 74000,
    unit: "sak",
    storeName: "TB Agung Sentosa",
    storeLocation: "Jakarta Selatan",
    stock: 240,
    description:
      "High-strength Portland composite cement formulated for structural columns, smooth plastering, and tropical humidity resistance.",
    specs: ["Weight: 50 kg", "SNI 7064:2014", "Fast-setting formula"],
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80",
    altOffers: [
      { store: "Mitra Bangunan Bali", location: "Denpasar", price: 78500 },
      { store: "Depot Jaya Konstruksi", location: "Bandung", price: 75000 },
    ],
  },
  {
    id: 2,
    name: "Terracotta Breeze Block Artisan",
    category: "Bricks & Blocks",
    price: 18500,
    unit: "pcs",
    storeName: "Atelier Clayworks",
    storeLocation: "Ubud, Bali",
    stock: 1200,
    description:
      "Hand-pressed kiln-fired terracotta ventilation blocks for tropical facades, sunscreens, and courtyard partitions.",
    specs: ["Size: 20 × 20 × 10 cm", "Natural kiln-fired clay", "UV & weatherproof"],
    image:
      "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=900&q=80",
    altOffers: [
      { store: "TB Bumi Indah", location: "Jakarta Selatan", price: 21000 },
    ],
  },
  {
    id: 3,
    name: "Italian Cream Travertine Slab",
    category: "Tiles & Flooring",
    price: 685000,
    unit: "m²",
    storeName: "Stone & Ivory Gallery",
    storeLocation: "Kemang, Jakarta",
    stock: 85,
    description:
      "Honed natural cream travertine stone slabs bringing warm resort elegance to living rooms, bathrooms, and pool decks.",
    specs: ["Size: 60 × 120 cm", "Thickness: 18 mm", "Honed matte finish"],
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80",
    altOffers: [
      { store: "Bali Natural Stone", location: "Seminyak", price: 660000 },
    ],
  },
  {
    id: 4,
    name: "Kiln-Dried Perhutani Teak Plank",
    category: "Wood & Timber",
    price: 920000,
    unit: "batang",
    storeName: "Kayu Nusantara",
    storeLocation: "Bandung",
    stock: 46,
    description:
      "Grade-A seasoned Indonesian teak timber ideal for bespoke doors, ceiling beams, pergolas, and outdoor decking.",
    specs: ["Length: 300 cm", "Moisture < 12%", "Termite resistant"],
    image:
      "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=900&q=80",
    altOffers: [
      { store: "Jati Craft Bali", location: "Gianyar", price: 895000 },
    ],
  },
  {
    id: 5,
    name: "Mineral Limewash Wall Paint 5L",
    category: "Paint & Coating",
    price: 495000,
    unit: "galon",
    storeName: "Atelier Color Studio",
    storeLocation: "Jakarta Selatan",
    stock: 64,
    description:
      "Breathable zero-VOC mineral limewash in Warm Ivory & Terracotta Earth tones for rich, velvety architectural walls.",
    specs: ["Coverage: 35–45 m²", "Zero VOC", "Breathable matte mineral"],
    image:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80",
    altOffers: [
      { store: "Warna Tropis", location: "Denpasar", price: 515000 },
    ],
  },
  {
    id: 6,
    name: "Besi Beton Ulir SNI 13mm",
    category: "Steel & Metal",
    price: 138000,
    unit: "batang",
    storeName: "Baja Mandiri",
    storeLocation: "Jakarta & Bekasi",
    stock: 320,
    description:
      "Certified deformed steel rebar 12m length engineered for earthquake-resistant reinforced concrete foundations and beams.",
    specs: ["Diameter: 13 mm", "Length: 12 m", "BJTS 420B"],
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80",
    altOffers: [
      { store: "TB Agung Sentosa", location: "Jakarta Selatan", price: 142000 },
    ],
  },
  {
    id: 7,
    name: "Pasir Silika Cuci Halus (1 m³)",
    category: "Sand & Aggregates",
    price: 380000,
    unit: "m³",
    storeName: "Depot Jaya Konstruksi",
    storeLocation: "Bandung",
    stock: 70,
    description:
      "Washed fine river silica sand free from clay impurities for smooth wall plastering and high-density screed.",
    specs: ["Volume: 1 m³", "Washed low-silt", "Ready for mortar"],
    image:
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80",
    altOffers: [
      { store: "TB Agung Sentosa", location: "Jakarta Selatan", price: 410000 },
    ],
  },
  {
    id: 8,
    name: "Pipa PPR Air Panas & Dingin 3/4\"",
    category: "Plumbing",
    price: 112000,
    unit: "batang",
    storeName: "Sanitari Prima",
    storeLocation: "Denpasar, Bali",
    stock: 150,
    description:
      "Food-grade polypropylene random copolymer pipe engineered for high-pressure hot & cold villa plumbing lines.",
    specs: ["Length: 4 m", "PN 20 pressure rating", "50-year service life"],
    image:
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=80",
    altOffers: [
      { store: "TB Agung Sentosa", location: "Jakarta Selatan", price: 118000 },
    ],
  },
  {
    id: 9,
    name: "Kabel NYM 3x2.5mm Tembaga Murni",
    category: "Electrical Supplies",
    price: 680000,
    unit: "roll (50m)",
    storeName: "Cahaya Elektro",
    storeLocation: "Jakarta Selatan",
    stock: 42,
    description:
      "Pure copper 3-core PVC insulated residential electrical cable with LMK & SNI certification for safe architectural lighting.",
    specs: ["Length: 50 m", "99.9% Pure Copper", "SNI & LMK Certified"],
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
    altOffers: [
      { store: "Mitra Bangunan Bali", location: "Denpasar", price: 705000 },
    ],
  },
  {
    id: 10,
    name: "Minimalist Teak & Glass Pivot Door",
    category: "Doors & Windows",
    price: 7850000,
    unit: "unit",
    storeName: "Kayu Nusantara",
    storeLocation: "Bandung",
    stock: 8,
    description:
      "Architectural solid teak pivot entrance door with tempered bronze-tinted glass sidelight and concealed hydraulic closer.",
    specs: ["Size: 120 × 240 cm", "Tempered glass 10mm", "Solid teak frame"],
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
    altOffers: [
      { store: "Jati Craft Bali", location: "Gianyar", price: 7650000 },
    ],
  },
];
