export const VENDOR_CATEGORIES = [
  { key: "All", en: "All Categories", id: "Semua Kategori" },
  { key: "lighting", en: "Lighting & Lamps", id: "Lampu & Pencahayaan" },
  { key: "ceiling", en: "Ceiling (Plafon)", id: "Plafon & Partisi" },
  { key: "wall", en: "Wall & Finishing", id: "Dinding & Finishing" },
  { key: "plumbing", en: "Plumbing & Sanitary", id: "Pipa & Sanitari" },
  { key: "frames", en: "Frames, Doors & Windows", id: "Kusen, Pintu & Jendela" },
  { key: "furniture", en: "Furniture & Kitchen Set", id: "Furniture & Kitchen Set" },
  { key: "flooring", en: "Flooring & Natural Stone", id: "Lantai, Keramik & Marmer" },
  { key: "roofing", en: "Roofing & Canopy", id: "Atap & Kanopi" },
  { key: "smarthome", en: "Smart Home & Security", id: "Smart Home & Keamanan" },
];

export const VENDORS = [
  {
    id: 1,
    name: "Lumiere Tropika Lighting",
    categoryId: "lighting",
    categoryLabel: { en: "Lighting & Lamps", id: "Lampu & Pencahayaan" },
    tagline: {
      en: "Architectural indoor, landscape, and warm ambient LED systems.",
      id: "Sistem pencahayaan arsitektural interior, taman, dan LED hangat.",
    },
    location: "Kemang, Jakarta Selatan",
    serviceAreas: {
      en: "Jabodetabek, Bandung, Bali & Nationwide Delivery",
      id: "Jabodetabek, Bandung, Bali & Pengiriman Seluruh Indonesia",
    },
    established: 2015,
    rating: 4.9,
    reviews: 82,
    minOrder: { en: "10 units or 1 project lighting package", id: "10 unit atau 1 paket pencahayaan proyek" },
    leadTime: { en: "5 – 14 business days", id: "5 – 14 hari kerja" },
    warranty: {
      en: "3-year LED driver & fixture replacement warranty",
      id: "Garansi ganti unit & driver LED hingga 3 tahun",
    },
    certifications: ["SNI IEC 60598", "IP65 / IP67 Outdoor Rated", "CRI 95+ True Color"],
    description: {
      en: "Lumiere Tropika supplies architectural-grade recessed downlights, warm 2700K indirect cove strips, brass wall sconces, and IP67 tropical garden uplights tailored for villas and modern residences.",
      id: "Lumiere Tropika menyediakan lampu arsitektural mulai dari downlight tanam anti-silau, LED strip indirect 2700K, lampu dinding kuningan, hingga lampu taman tahan hujan IP67.",
    },
    highlights: {
      en: [
        "Complimentary Dialux lighting layout review for villa & house plans",
        "Dim-to-warm and DALI / Zigbee smart dimmer compatibility",
        "Custom brass, matte black, and brushed bronze finishes",
      ],
      id: [
        "Gratis konsultasi titik lampu & simulasi Dialux untuk denah rumah/vila",
        "Mendukung sistem dimmer pintar (DALI, Tuya, Zigbee)",
        "Pilihan finishing kuningan, hitam matte, dan perunggu custom",
      ],
    },
    catalog: [
      {
        name: "Anti-Glare Deep Recessed Downlight 12W (2700K)",
        spec: "CRI 95+, Bridgelux COB, Cut-out 75mm, IP44",
        priceRange: "IDR 245.000 – 360.000 / unit",
      },
      {
        name: "IP67 Tropical Landscape Spike Uplight",
        spec: "Die-cast aluminum, 9W warm white, waterproof seal",
        priceRange: "IDR 480.000 – 720.000 / unit",
      },
      {
        name: "Rattan & Brass Architectural Pendant Series",
        spec: "Handwoven natural rattan + solid brass canopy",
        priceRange: "IDR 1.850.000 – 3.400.000 / unit",
      },
      {
        name: "Seamless Aluminum Cove LED Profile (24V)",
        spec: "14.4W/m high-density COB dotless strip + diffuser",
        priceRange: "IDR 195.000 – 285.000 / meter",
      },
    ],
    referenceProjects: ["Ubud Sanctuary Villa", "Senopati Art Loft", "Canggu Courtyard Resort"],
    contact: {
      phone: "+62 21 7198 441",
      whatsapp: "+62 811-8890-301",
      email: "sales@lumieretropika.id",
      showroom: "Jl. Kemang Timur No. 42, Jakarta Selatan",
    },
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    name: "Arsitek Plafon & Akustik Nusantara",
    categoryId: "ceiling",
    categoryLabel: { en: "Ceiling (Plafon)", id: "Plafon & Partisi" },
    tagline: {
      en: "Moisture-resistant gypsum, WPC wood ceiling slats & acoustic panels.",
      id: "Plafon gypsum tahan lembap, kisi-kisi kayu WPC, dan panel akustik.",
    },
    location: "Serpong, Tangerang & Bandung",
    serviceAreas: {
      en: "Jabodetabek, Banten, Jawa Barat (Supply + Installation)",
      id: "Jabodetabek, Banten, Jawa Barat (Material + Jasa Pasang)",
    },
    established: 2013,
    rating: 4.8,
    reviews: 67,
    minOrder: { en: "25 m² installed area", id: "Minimal 25 m² luas pemasangan" },
    leadTime: { en: "3 – 10 business days", id: "3 – 10 hari kerja" },
    warranty: {
      en: "5-year galvanized frame & joint crack-free warranty",
      id: "Garansi rangka hollow anti-karat & sambungan anti-retak 5 tahun",
    },
    certifications: ["SNI Gypsum Moisture Shield", "Galvalum Zinc-Coated Frame", "Class-A Fire Retardant"],
    description: {
      en: "Specialized ceiling contractor and supplier delivering shadow-line recessed ceilings, moisture-proof bathroom gypsum, WPC teak-tone soffits, and acoustic felt slat ceilings.",
      id: "Supplier sekaligus aplikator plafon profesional untuk plafon drop shadow-line, gypsum anti-lembap kamar mandi, plafon WPC motif kayu jati, serta plafon peredam suara.",
    },
    highlights: {
      en: [
        "Precision laser-leveled galvanized hollow frame installation",
        "Integrated curtain pelmet & concealed LED cove pockets",
        "Termite-proof and weather-stable PVC/WPC eaves for exteriors",
      ],
      id: [
        "Pemasangan rangka hollow galvanis presisi menggunakan laser level",
        "Pembuatan ceruk gorden & hidden LED cove rapi tanpa gelombang",
        "Material PVC/WPC eksterior tahan rayap dan cuaca lembap",
      ],
    },
    catalog: [
      {
        name: "Shadow-Line Moisture-Resistant Gypsum Ceiling",
        spec: "9mm / 12mm moisture board + 0.45mm galvalum frame",
        priceRange: "IDR 185.000 – 265.000 / m²",
      },
      {
        name: "Teak-Tone WPC Outdoor Soffit & Ceiling",
        spec: "UV-stabilized wood-plastic composite, interlocking joint",
        priceRange: "IDR 340.000 – 490.000 / m²",
      },
      {
        name: "Acoustic Felt Oak Slat Ceiling Panel",
        spec: "NRC 0.85 sound absorption + natural veneer slats",
        priceRange: "IDR 520.000 – 750.000 / m²",
      },
    ],
    referenceProjects: ["BSD Tropical Modern House", "Bintaro Studio Residence", "Dago Hill Villa"],
    contact: {
      phone: "+62 21 5312 889",
      whatsapp: "+62 812-9400-512",
      email: "hello@plafonnusantara.id",
      showroom: "Ruko Mendrisio Gading Serpong Blok B-18",
    },
    image:
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    name: "TerraWall Studio & Stonecraft",
    categoryId: "wall",
    categoryLabel: { en: "Wall & Finishing", id: "Dinding & Finishing" },
    tagline: {
      en: "Fluted wall panels, limewash mineral paints, terrazzo & natural limestone.",
      id: "Panel dinding fluted, cat mineral limewash, teraso, dan batu kapur alam.",
    },
    location: "Denpasar, Bali & Jakarta Selatan",
    serviceAreas: {
      en: "Bali, Jakarta, Surabaya & Nationwide Crated Shipping",
      id: "Bali, Jakarta, Surabaya & Pengiriman Peti Kayu Nasional",
    },
    established: 2017,
    rating: 4.9,
    reviews: 74,
    minOrder: { en: "10 m² material order", id: "Minimal pembelian 10 m²" },
    leadTime: { en: "4 – 12 business days", id: "4 – 12 hari kerja" },
    warranty: {
      en: "2-year colorfastness & sealer performance guarantee",
      id: "Garansi ketahanan warna & lapisan pelindung batu alam 2 tahun",
    },
    certifications: ["Zero-VOC Mineral Pigments", "Hand-Selected Palimanan & Limestone"],
    description: {
      en: "Curated architectural wall surfaces featuring breathable mineral limewash, solid teak fluted battens, microcement bathroom finishes, and precision-cut Javanese limestone cladding.",
      id: "Menghadirkan pelapis dinding arsitektural seperti cat limewash bernapas, panel kayu jati fluted, microcement tanpa nat untuk kamar mandi, serta batu kapur dan palimanan pilihan.",
    },
    highlights: {
      en: [
        "Physical sample boards shipped within 48 hours",
        "Certified microcement and limewash applicators available",
        "Custom stone thickness and honed/brushed surface textures",
      ],
      id: [
        "Tersedia pengiriman sample board material dalam 48 jam",
        "Didukung tim aplikator khusus microcement dan limewash",
        "Ketebalan batu dan tekstur permukaan (honed/kasar) dapat dipesan custom",
      ],
    },
    catalog: [
      {
        name: "Breathable Mineral Limewash Paint (20L Pail)",
        spec: "Zero VOC, matte artisanal movement, 80-100m² coverage",
        priceRange: "IDR 1.650.000 – 2.250.000 / pail",
      },
      {
        name: "Solid Teak Fluted Wall Panel (240x15cm)",
        spec: "Kiln-dried Grade-A teak, matte water-based coating",
        priceRange: "IDR 420.000 – 590.000 / panel",
      },
      {
        name: "Seamless Waterproof Microcement System",
        spec: "3-coat polymer cement + polyurethane matte sealer",
        priceRange: "IDR 450.000 – 650.000 / m²",
      },
      {
        name: "Honed Kerobokan Limestone Cladding",
        spec: "Precision-cut 30x60x2cm natural warm ivory stone",
        priceRange: "IDR 360.000 – 520.000 / m²",
      },
    ],
    referenceProjects: ["Uluwatu Cliffside Residence", "Menteng Heritage Townhouse", "Seminyak Spa Suite"],
    contact: {
      phone: "+62 361 844 210",
      whatsapp: "+62 818-0922-710",
      email: "studio@terrawall.id",
      showroom: "Jl. Sunset Road No. 88, Bali & Kemang Raya, Jakarta",
    },
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    name: "HydroFlow Sanitary & Piping",
    categoryId: "plumbing",
    categoryLabel: { en: "Plumbing & Sanitary", id: "Pipa & Sanitari" },
    tagline: {
      en: "German-spec PPR pipes, concealed mixers, copper fittings & luxury sanitaryware.",
      id: "Pipa PPR standar Jerman, kran tanam, fitting kuningan & sanitari mewah.",
    },
    location: "Jakarta Barat & Surabaya",
    serviceAreas: {
      en: "All Java, Bali & Major Indonesian Cities",
      id: "Seluruh Pulau Jawa, Bali & Kota Besar Indonesia",
    },
    established: 2011,
    rating: 4.8,
    reviews: 91,
    minOrder: { en: "No minimum for sanitaryware; 20m pipe batch", id: "Tanpa minimum untuk sanitari; min 20m untuk pipa" },
    leadTime: { en: "2 – 7 business days", id: "2 – 7 hari kerja" },
    warranty: {
      en: "10-year PPR pressure pipe warranty & 5-year ceramic cartridge warranty",
      id: "Garansi pipa tekanan PPR 10 tahun & garansi cartridge keramik 5 tahun",
    },
    certifications: ["DIN 8077/8078 PPR", "SNI Lead-Free Brass", "Water-Saving 4.5L Flush"],
    description: {
      en: "Complete residential plumbing backbone and bathroom fixture supplier—from PN20 hot-water PPR piping and silent drainage pipes to brushed brass rain showers and smart toilets.",
      id: "Pemasok sistem perpipaan bangunan lengkap mulai dari pipa air panas PPR PN20, pipa pembuangan kedap suara, hingga rain-shower kuningan dan kloset pintar.",
    },
    highlights: {
      en: [
        "Full MEP plumbing bill-of-quantities calculation from floor plans",
        "Spare ceramic cartridges and valves stocked locally",
        "Acoustic low-noise PVC drainage systems for multi-story homes",
      ],
      id: [
        "Bantuan hitung kebutuhan pipa & fitting berdasarkan gambar denah MEP",
        "Suku cadang cartridge dan katup tersedia lengkap di gudang lokal",
        "Tersedia pipa pembuangan kedap suara untuk rumah bertingkat",
      ],
    },
    catalog: [
      {
        name: "PN20 Hot & Cold PPR Pipe System (20mm–63mm)",
        spec: "Food-grade polypropylene, heat-fusion leak-free joints",
        priceRange: "IDR 32.000 – 145.000 / meter",
      },
      {
        name: "Brushed Brass Concealed Thermostatic Shower Set",
        spec: "Solid brass body, 300mm rain head + hand shower",
        priceRange: "IDR 4.200.000 – 6.800.000 / set",
      },
      {
        name: "Rimless Wall-Hung Ceramic Toilet + Concealed Cistern",
        spec: "Soft-close seat, dual flush 3/4.5L, heavy-duty frame",
        priceRange: "IDR 5.900.000 – 9.500.000 / set",
      },
    ],
    referenceProjects: ["Pondok Indah Modern Villa", "Sanur Boutique Suites", "PIK 2 Residence"],
    contact: {
      phone: "+62 21 5690 331",
      whatsapp: "+62 811-9712-640",
      email: "order@hydroflow.co.id",
      showroom: "Jl. Panjang Arteri Kedoya No. 19, Jakarta Barat",
    },
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    name: "Karya Kayu & Aluminium Kusen",
    categoryId: "frames",
    categoryLabel: { en: "Frames, Doors & Windows", id: "Kusen, Pintu & Jendela" },
    tagline: {
      en: "Kiln-dried solid teak doors, thermal-break aluminum & UPVC window systems.",
      id: "Pintu kayu jati oven solid, kusen aluminium kedap suara & sistem jendela UPVC.",
    },
    location: "Yogyakarta, Bali & Tangerang",
    serviceAreas: {
      en: "Java & Bali (Free Site Measurement & Installation)",
      id: "Jawa & Bali (Gratis Survey Pengukuran & Pemasangan)",
    },
    established: 2010,
    rating: 4.9,
    reviews: 108,
    minOrder: { en: "3 door/window openings per order", id: "Minimal 3 unit bukaan pintu/jendela" },
    leadTime: { en: "14 – 25 business days (custom size)", id: "14 – 25 hari kerja (ukuran custom)" },
    warranty: {
      en: "5-year hardware & anti-warp timber structural guarantee",
      id: "Garansi aksesoris engsel/kunci & struktur anti-melengkung 5 tahun",
    },
    certifications: ["SVLK Legal Timber", "12% Kiln-Dried Moisture", "Double-Glazed Acoustic"],
    description: {
      en: "Precision fabrication of oversized pivot entrance doors, slim-profile sliding glass patio systems, Louvered teak shutters, and double-glazed soundproof bedroom windows.",
      id: "Fabrikasi presisi untuk pintu utama pivot ukuran besar, pintu geser kaca profil tipis menuju taman, jalusi kayu jati, dan jendela kamar kedap suara double-glass.",
    },
    highlights: {
      en: [
        "Laser site measurement after plastering for zero-gap tolerances",
        "European multi-point locking hardware and heavy-duty hinges",
        "Custom wood stains or powder-coated anodized aluminum colors",
      ],
      id: [
        "Pengukuran ulang menggunakan laser setelah plesteran agar presisi tanpa celah",
        "Menggunakan sistem penguncian multi-point & engsel heavy-duty",
        "Tersedia pilihan warna kayu natural hingga powder-coating aluminium",
      ],
    },
    catalog: [
      {
        name: "Oversized Solid Teak Pivot Entrance Door",
        spec: "45mm solid Perhutani Grade-A teak + concealed pivot hinge",
        priceRange: "IDR 12.500.000 – 24.000.000 / unit",
      },
      {
        name: "Slim-Frame Aluminum Sliding Patio Door (3-Track)",
        spec: "2.2mm extruded profile + 10mm tempered clear/tinted glass",
        priceRange: "IDR 2.400.000 – 3.600.000 / m²",
      },
      {
        name: "Acoustic Double-Glazed UPVC Casement Window",
        spec: "5mm+12A+5mm insulated glass, 38dB noise reduction",
        priceRange: "IDR 1.850.000 – 2.750.000 / m²",
      },
    ],
    referenceProjects: ["Ubud Ridge Pavilion", "Kebayoran Baru Townhouse", "Canggu Surf Villas"],
    contact: {
      phone: "+62 274 445 910",
      whatsapp: "+62 812-2790-883",
      email: "atelier@karyakusen.id",
      showroom: "Jl. Raya Serpong KM 8 & Jl. Palagan KM 9 Yogyakarta",
    },
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    name: "Surya Jati Kitchen & Bespoke Joinery",
    categoryId: "furniture",
    categoryLabel: { en: "Furniture & Kitchen Set", id: "Furniture & Kitchen Set" },
    tagline: {
      en: "Architectural kitchen sets, walk-in wardrobes & solid timber loose furniture.",
      id: "Kitchen set arsitektural, walk-in wardrobe, dan furnitur kayu solid custom.",
    },
    location: "Jakarta Selatan & Jepara",
    serviceAreas: {
      en: "Jabodetabek, Bandung, Bali (Design, Build & Install)",
      id: "Jabodetabek, Bandung, Bali (Desain, Produksi & Pemasangan)",
    },
    established: 2014,
    rating: 5.0,
    reviews: 96,
    minOrder: { en: "3 linear meters for kitchen/cabinetry", id: "Minimal 3 meter lari untuk kitchen set/lemari" },
    leadTime: { en: "21 – 35 business days", id: "21 – 35 hari kerja" },
    warranty: {
      en: "Lifetime Blum/Hafele hinge warranty & 3-year cabinetry structure",
      id: "Garansi engsel/rel Blum seumur hidup & struktur kabinet 3 tahun",
    },
    certifications: ["Moisture-Resistant Plywood Core", "E0 Low-Formaldehyde Laminate", "Blum Soft-Close"],
    description: {
      en: "Custom kitchen islands, pantry cabinetry, walk-in closets, and dining furniture crafted from anti-termite marine plywood, natural teak veneer, and sintered stone countertops.",
      id: "Spesialis pembuatan kitchen island, kabinet pantry, walk-in closet, dan meja makan custom berbahan plywood anti-rayap, veneer jati, serta top table sintered stone/marmer.",
    },
    highlights: {
      en: [
        "Complimentary 3D shop drawings and ergonomic layout planning",
        "Waterproof aluminum sink-cabinet base for wet kitchen durability",
        "Seamless integration for built-in ovens, dishwashers, and wine chillers",
      ],
      id: [
        "Gratis gambar kerja 3D dan penataan tata letak dapur ergonomis",
        "Bagian bawah sink menggunakan pelindung anti-air untuk ketahanan jangka panjang",
        "Presisi untuk kompor tanam, oven, dishwasher, dan kulkas built-in",
      ],
    },
    catalog: [
      {
        name: "Bespoke Tropical Kitchen Set (Upper + Lower)",
        spec: "18mm meranti plywood, HPL/duco finish, Blum soft-close",
        priceRange: "IDR 3.800.000 – 6.200.000 / meter lari",
      },
      {
        name: "Sintered Stone / Quartz Island Countertop",
        spec: "Scratch & heat-resistant 20mm slab with waterfall edge",
        priceRange: "IDR 2.600.000 – 4.400.000 / meter lari",
      },
      {
        name: "Fluted Glass & Teak Walk-In Wardrobe",
        spec: "Integrated sensor LED strip + soft-close jewelry drawers",
        priceRange: "IDR 3.400.000 – 5.100.000 / m²",
      },
    ],
    referenceProjects: ["Kemang Courtyard Residence", "Senopati Sky Penthouse", "Seminyak Beach Villa"],
    contact: {
      phone: "+62 21 7590 882",
      whatsapp: "+62 811-1892-774",
      email: "design@suryajatijoinery.id",
      showroom: "Jl. Cipete Raya No. 28, Jakarta Selatan",
    },
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 7,
    name: "Marmer & Travertine Nusantara",
    categoryId: "flooring",
    categoryLabel: { en: "Flooring & Natural Stone", id: "Lantai, Keramik & Marmer" },
    tagline: {
      en: "Imported travertine slabs, sintered porcelain, teak parquet & pool stone.",
      id: "Slab marmer travertine, granit porcelain besar, parket jati & batu kolam.",
    },
    location: "Jakarta Utara & Bali",
    serviceAreas: {
      en: "Nationwide Delivery with Specialized Slab Transport",
      id: "Pengiriman Seluruh Indonesia dengan Armada Khusus Slab",
    },
    established: 2012,
    rating: 4.8,
    reviews: 63,
    minOrder: { en: "15 m² per SKU", id: "Minimal 15 m² per jenis material" },
    leadTime: { en: "3 – 10 business days", id: "3 – 10 hari kerja" },
    warranty: {
      en: "Guaranteed batch tone consistency & anti-warping wood core",
      id: "Jaminan keseragaman warna satu batch & garansi parket anti-muai",
    },
    certifications: ["PEI Class 4-5 Wear Rating", "R11 Anti-Slip Outdoor Grade"],
    description: {
      en: "Architectural flooring gallery offering honed Roman travertine, large-format 120x240cm porcelain slabs, engineered teak wood flooring, and Sukabumi green stone.",
      id: "Galeri material lantai arsitektural menyediakan travertine honed, granit slab 120x240cm, parket kayu jati engineered, dan batu hijau Sukabumi.",
    },
    highlights: {
      en: [
        "Book-matched slab layout preview before cutting",
        "Anti-slip R11 finishes for pool decks and outdoor terraces",
        "Complete adhesive, epoxy grout, and stone impregnator kits",
      ],
      id: [
        "Preview pola urat book-matched sebelum pemotongan slab",
        "Tersedia tekstur anti-slip R11 khusus area kolam renang & teras",
        "Tersedia lengkap perekat granit, nat epoxy, dan coating pelindung batu",
      ],
    },
    catalog: [
      {
        name: "Honed Ivory Travertine Porcelain Slab (120x240cm)",
        spec: "9mm rectified Italian-tech body, matte silky surface",
        priceRange: "IDR 580.000 – 890.000 / m²",
      },
      {
        name: "Engineered Indonesian Teak Wood Flooring",
        spec: "4mm solid teak top layer + multi-ply birch base, click-lock",
        priceRange: "IDR 690.000 – 980.000 / m²",
      },
      {
        name: "Natural Sukabumi Green Pool Stone (10x10 / 15x15)",
        spec: "Hand-selected first-grade green zeolite pool stone",
        priceRange: "IDR 260.000 – 380.000 / m²",
      },
    ],
    referenceProjects: ["Jimbaran Cliff Estate", "Menteng Pavilion", "Cilandak Garden House"],
    contact: {
      phone: "+62 21 6620 911",
      whatsapp: "+62 813-8800-192",
      email: "gallery@marmernusantara.id",
      showroom: "Jl. Mangga Dua Raya Blok C-12, Jakarta",
    },
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 8,
    name: "Atap Tropis & Kanopi Presisi",
    categoryId: "roofing",
    categoryLabel: { en: "Roofing & Canopy", id: "Atap & Kanopi" },
    tagline: {
      en: "Flat terracotta tiles, bitumen shingles, steel trusses & motorized pergolas.",
      id: "Genteng datar keramik, sirap bitumen, rangka baja ringan & pergola otomatis.",
    },
    location: "Bandung & Bekasi",
    serviceAreas: {
      en: "Jabodetabek, Jawa Barat & Bali",
      id: "Jabodetabek, Jawa Barat & Bali",
    },
    established: 2016,
    rating: 4.8,
    reviews: 54,
    minOrder: { en: "20 m² roofing or 1 canopy unit", id: "Minimal 20 m² atap atau 1 unit kanopi" },
    leadTime: { en: "7 – 16 business days", id: "7 – 16 hari kerja" },
    warranty: {
      en: "10-year structural & leak-free workmanship warranty",
      id: "Garansi struktur rangka & anti-bocor pemasangan selama 10 tahun",
    },
    certifications: ["AZ150 Zincalume Truss", "UV-Filtered Tempered Skylight"],
    description: {
      en: "Engineered tropical roofing solutions combining heat-reflective aluminum foil insulation, flat ceramic tiles, timber-look shingle roofs, and motorized louver canopies.",
      id: "Solusi atap tropis berteknologi insulasi penolak panas, genteng keramik datar, atap sirap bitumen, hingga kanopi louver aluminium buka-tutup.",
    },
    highlights: {
      en: [
        "Structural wind-load and rainwater gutter capacity calculations",
        "Double-layer radiant heat barrier keeps upper floors 4°C cooler",
        "Motorized louver pergolas with integrated rain sensors",
      ],
      id: [
        "Perhitungan beban angin serta kapasitas talang hujan deras tropis",
        "Insulasi peredam panas ganda menurunkan suhu lantai atas hingga 4°C",
        "Kanopi louver bermotor tersedia dengan sensor hujan otomatis",
      ],
    },
    catalog: [
      {
        name: "Motorized Aluminum Louver Pergola Canopy",
        spec: "Powder-coated aluminum blades + remote/app control + LED",
        priceRange: "IDR 2.850.000 – 4.100.000 / m²",
      },
      {
        name: "Architectural Flat Ceramic Roof Tile Package",
        spec: "Kiln-fired matte charcoal/terracotta + AZ150 truss + foil",
        priceRange: "IDR 410.000 – 560.000 / m²",
      },
    ],
    referenceProjects: ["Lembang Glass Villa", "Bintaro Courtyard Home", "Ubud Open Terrace"],
    contact: {
      phone: "+62 22 7201 445",
      whatsapp: "+62 812-2098-441",
      email: "info@ataptropis.id",
      showroom: "Jl. Soekarno Hatta No. 310, Bandung",
    },
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 9,
    name: "Aegis Smart Living & Security",
    categoryId: "smarthome",
    categoryLabel: { en: "Smart Home & Security", id: "Smart Home & Keamanan" },
    tagline: {
      en: "Smart door locks, motorized curtain tracks, climate automation & AI CCTV.",
      id: "Kunci pintu pintar, rel gorden otomatis, kontrol AC pintar & CCTV AI.",
    },
    location: "Jakarta Selatan & Surabaya",
    serviceAreas: {
      en: "Jabodetabek, Bandung, Surabaya, Bali",
      id: "Jabodetabek, Bandung, Surabaya, Bali",
    },
    established: 2018,
    rating: 4.9,
    reviews: 49,
    minOrder: { en: "1 room starter kit or full-home package", id: "1 paket ruangan atau paket rumah lengkap" },
    leadTime: { en: "2 – 7 business days", id: "2 – 7 hari kerja" },
    warranty: {
      en: "2-year on-site hardware replacement & 24/7 app support",
      id: "Garansi ganti unit di lokasi 2 tahun & dukungan teknis aplikasi",
    },
    certifications: ["Apple HomeKit / Matter Ready", "Zigbee 3.0 Mesh", "IP67 Night-Vision"],
    description: {
      en: "Discreet home automation and perimeter security integrating biometric teak-compatible smart locks, silent motorized drapery tracks, scene lighting switches, and 4K AI cameras.",
      id: "Integrasi rumah pintar dan keamanan modern meliputi smart lock biometrik untuk pintu kayu, rel gorden otomatis senyap, saklar sentuh skenario, dan kamera CCTV 4K.",
    },
    highlights: {
      en: [
        "Works seamlessly even when internet drops via local Zigbee hub",
        "Pre-wiring blueprint coordination with your project electrician",
        "Single mobile app for lighting, AC, curtains, gate, and CCTV",
      ],
      id: [
        "Tetap berjalan lancar secara lokal melalui hub Zigbee meski internet terputus",
        "Koordinasi langsung denah jalur kabel dengan tukang listrik proyek",
        "Satu aplikasi terpadu untuk lampu, AC, gorden, pagar, dan CCTV",
      ],
    },
    catalog: [
      {
        name: "Palm-Vein & Face ID Architectural Smart Door Lock",
        spec: "Matte bronze/black alloy, fits 40–90mm wooden/aluminum doors",
        priceRange: "IDR 4.900.000 – 7.800.000 / unit",
      },
      {
        name: "Silent Motorized Curtain & Sheer Track (up to 6m)",
        spec: "26dB quiet motor, app/voice/manual pull-to-start",
        priceRange: "IDR 2.600.000 – 4.200.000 / set",
      },
      {
        name: "Full-Home 4K AI Color-Night CCTV (4-Cam NVR Kit)",
        spec: "PoE cabling, human/vehicle detection, 2TB local NVR",
        priceRange: "IDR 8.500.000 – 12.900.000 / paket",
      },
    ],
    referenceProjects: ["Senopati Smart Penthouse", "Canggu Villa Estate", "Menteng Residence"],
    contact: {
      phone: "+62 21 2904 118",
      whatsapp: "+62 811-8023-990",
      email: "concierge@aegisliving.id",
      showroom: "Jl. Senopati No. 54, Jakarta Selatan",
    },
    image:
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80",
  },
];
