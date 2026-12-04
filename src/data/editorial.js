export const TESTIMONIALS = [
  {
    id: 1,
    name: "Darius & Elena Kusuma",
    role: "Villa Homeowners, Ubud",
    quote:
      "Atelier Property transformed what usually feels fragmented into a serene, guided journey. We discovered our hillside plot, hired our architect, and sourced limestone directly on one platform.",
  },
  {
    id: 2,
    name: "Arya Dharmawan",
    role: "Principal Architect, Studio Nusa",
    quote:
      "Having verified material suppliers, transparent RAB budgets, and real-time site photo tracking keeps our clients informed and projects moving with calm precision.",
  },
  {
    id: 3,
    name: "Melati Gunawan",
    role: "Boutique Hospitality Developer",
    quote:
      "The curation feels like a design studio rather than a noisy marketplace. Every contractor and material supplier we engaged delivered museum-grade craftsmanship.",
  },
  {
    id: 4,
    name: "Hendrik & Nadia Tanoto",
    role: "Private Residence Owners, Canggu",
    quote:
      "From site consultation to the final timber joinery, the Atelier team connected us with builders who genuinely cared about every architectural detail.",
  },
  {
    id: 5,
    name: "Raka Pradipta",
    role: "Creative Retreat Founder, Uluwatu",
    quote:
      "Our cliffside renovation stayed on schedule and within budget. Having dedicated artisans and clear communication made the entire process effortless.",
  },
];

export const ARTICLES = [
  {
    id: 1,
    category: "ARCHITECTURE",
    readTime: "5 min read",
    date: "November 2026",
    title: "Designing for Tropical Serenity: Passive Cooling & Natural Materials",
    excerpt:
      "How cross-ventilation, deep roof overhangs, and lime-washed terracotta keep tropical residences cool without heavy mechanical cooling.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
    content: [
      "True tropical luxury is measured by how effortlessly a home breathes. By orienting living pavilions away from harsh western sun and introducing open courtyards, warm air rises naturally while cool breezes sweep across shaded stone floors.",
      "Materials matter just as much as orientation. Kiln-fired terracotta breeze blocks filter intense daylight into soft dappled patterns, while porous limestone and teak age gracefully in coastal humidity.",
    ],
  },
  {
    id: 2,
    category: "CONSTRUCTION",
    readTime: "4 min read",
    date: "November 2026",
    title: "Building a Transparent RAB: Avoiding Hidden Costs in Villa Renovations",
    excerpt:
      "A practical breakdown of structural, finishing, and contingency allocations before breaking ground on your next project.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80",
    content: [
      "Most budget overruns happen in the finishing stage—not the structural shell. Separating your Bill of Quantities (RAB) into clear structural, MEP, and material finish allowances gives you full control over every Rupiah.",
      "Always reserve a 10% contingency buffer and lock in core stone, timber, and sanitary prices early through verified suppliers.",
    ],
  },
  {
    id: 3,
    category: "MATERIALS",
    readTime: "4 min read",
    date: "October 2026",
    title: "Travertine vs. Limestone: Choosing Timeless Stone for Floors & Pools",
    excerpt:
      "Comparing porosity, slip resistance, and patina across Indonesia's most sought-after architectural stones.",
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1000&q=80",
    content: [
      "Honed travertine delivers a warm, cloud-like ivory surface ideal for indoor living areas and covered terraces. For wet pool decks, pair it with bush-hammered limestone or natural Sukabumi green stone for natural grip.",
      "Sealing natural stone with a breathable penetrating sealer once a year preserves its matte beauty without adding artificial gloss.",
    ],
  },
];

export const INITIAL_PROJECTS = [
  {
    id: 1,
    name: "Villa Pererenan Courtyard",
    location: "Canggu, Bali",
    type: "New Build · Tropical Villa",
    status: "In Progress",
    progress: 68,
    budgetTotal: 3200000000,
    rabItems: [
      { id: 1, category: "Structure & Foundation", planned: 1200000000 },
      { id: 2, category: "Timber, Doors & Roofing", planned: 850000000 },
      { id: 3, category: "Stone, Tiles & Pool", planned: 650000000 },
      { id: 4, category: "MEP & Architectural Lighting", planned: 500000000 },
    ],
    expenses: [
      { id: 1, date: "2026-11-10", title: "Reinforced Concrete Pour", amount: 640000000 },
      { id: 2, date: "2026-11-22", title: "Italian Cream Travertine (120m²)", amount: 82200000 },
      { id: 3, date: "2026-11-28", title: "Teak Joinery Deposit", amount: 145000000 },
    ],
    materialsChecklist: [
      { id: 1, name: "Semen Portland Premium (200 sak)", checked: true },
      { id: 2, name: "Terracotta Breeze Block (600 pcs)", checked: true },
      { id: 3, name: "Italian Cream Travertine Slab", checked: false },
      { id: 4, name: "Mineral Limewash Warm Ivory", checked: false },
    ],
    timeline: [
      { id: 1, phase: "Site Clearing & Foundation", period: "Oct 2026", status: "Completed" },
      { id: 2, phase: "Structural Columns & Roof", period: "Nov 2026", status: "Completed" },
      { id: 3, phase: "Stone Cladding & Joinery", period: "Dec 2026", status: "Active" },
      { id: 4, phase: "Landscape & Handover", period: "Jan 2027", status: "Upcoming" },
    ],
    tasks: [
      { id: 1, title: "Approve limewash sample on courtyard wall", done: true },
      { id: 2, title: "Inspect PPR hot water pressure test", done: true },
      { id: 3, title: "Confirm teak pivot door hardware", done: false },
    ],
    photos: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80",
    ],
  },
];
