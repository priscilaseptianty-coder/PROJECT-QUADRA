import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatIDR } from "../data/properties.js";
import { SERVICE_CATEGORIES, SERVICE_CATEGORY_LABELS } from "../data/services.js";
import { VENDOR_CATEGORIES } from "../data/vendors.js";

const EMPTY_PROP = {
  title: "",
  location: "",
  type: "Tropical Villa",
  status: "For Sale",
  price: 7500000000,
  buildingArea: 320,
  landArea: 500,
  bedrooms: 3,
  bathrooms: 3,
  image: "",
  description: "Curated tropical architecture residence.",
};

const EMPTY_PRO = {
  name: "",
  category: "Building Worker",
  location: "Jakarta Selatan",
  experience: "8 years",
  estimatedRate: "IDR 250.000 / day",
  phone: "+62 812-0000-000",
  availability: "Available Immediately",
  avatar: "",
  bio: "",
};

const EMPTY_VENDOR = {
  name: "",
  categoryId: "lighting",
  location: "Jakarta Selatan",
  established: 2020,
  tagline: "",
  description: "",
  leadTime: "7 – 14 business days",
  minOrder: "1 project batch",
  warranty: "2-year supplier warranty",
  whatsapp: "+62 812-0000-123",
  email: "partner@atelierproperty.id",
  sampleProduct: "",
  samplePrice: "IDR 350.000 – 1.200.000",
  image: "",
};

export default function AdminPage() {
  const {
    properties,
    professionals,
    vendors,
    testimonials,
    visitRequests,
    quoteRequests,
    vendorInquiries,
    architectConsults,
    legalBriefs,
    contactMessages,
    adminAuthenticated,
    loginAdmin,
    logoutAdmin,
    addPropertyListing,
    updatePropertyListing,
    deletePropertyListing,
    togglePropertyStatus,
    addProfessionalListing,
    updateProfessionalListing,
    deleteProfessionalListing,
    addVendorListing,
    updateVendorListing,
    deleteVendorListing,
    updateInquiryStatus,
    deleteInquiry,
    addTestimonial,
    deleteTestimonial,
  } = useAtelier();
  const { t, pick } = useLanguage();

  // Auth gate state
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState(false);

  // Active workspace tab persisted across refresh
  const [activeTab, setActiveTabState] = useState(() => {
    try {
      return sessionStorage.getItem("atelier_admin_tab_v1") || "overview";
    } catch {
      return "overview";
    }
  });

  function setActiveTab(tab) {
    setActiveTabState(tab);
    try {
      sessionStorage.setItem("atelier_admin_tab_v1", tab);
    } catch {
      // ignore
    }
  }

  // Filters
  const [propQuery, setPropQuery] = useState("");
  const [propStatusFilter, setPropStatusFilter] = useState("All");
  const [proQuery, setProQuery] = useState("");
  const [proCatFilter, setProCatFilter] = useState("All");
  const [vendorQuery, setVendorQuery] = useState("");
  const [vendorCatFilter, setVendorCatFilter] = useState("All");
  const [inboxChannel, setInboxChannel] = useState("all");

  // Create / Edit form states
  const [editingPropId, setEditingPropId] = useState(null);
  const [propForm, setPropForm] = useState(EMPTY_PROP);

  const [editingProId, setEditingProId] = useState(null);
  const [proForm, setProForm] = useState(EMPTY_PRO);

  const [editingVendorId, setEditingVendorId] = useState(null);
  const [vendorForm, setVendorForm] = useState(EMPTY_VENDOR);

  const [reviewForm, setReviewForm] = useState({ name: "", role: "", quote: "" });

  // Unified inquiry channels for Overview & Inbox
  const inquiryChannels = useMemo(
    () => [
      {
        key: "visitRequests",
        label: pick("Property Visits", "Kunjungan Properti"),
        items: visitRequests,
      },
      {
        key: "quoteRequests",
        label: pick("Service Quotes", "Penawaran Tukang"),
        items: quoteRequests,
      },
      {
        key: "vendorInquiries",
        label: pick("Vendor Inquiries", "Permintaan Vendor"),
        items: vendorInquiries,
      },
      {
        key: "architectConsults",
        label: "Architect Consult",
        items: architectConsults,
      },
      {
        key: "legalBriefs",
        label: "Legal & SHM Brief",
        items: legalBriefs,
      },
      {
        key: "contactMessages",
        label: pick("Concierge Messages", "Pesan Concierge"),
        items: contactMessages,
      },
    ],
    [
      visitRequests,
      quoteRequests,
      vendorInquiries,
      architectConsults,
      legalBriefs,
      contactMessages,
      pick,
    ]
  );

  const allInquiries = useMemo(() => {
    const merged = [];
    for (const ch of inquiryChannels) {
      for (const item of ch.items) {
        merged.push({
          ...item,
          channelKey: ch.key,
          channelLabel: ch.label,
        });
      }
    }
    return merged.sort((a, b) => (b.id || 0) - (a.id || 0));
  }, [inquiryChannels]);

  const saleValuation = useMemo(
    () =>
      properties
        .filter((p) => p.status === "For Sale")
        .reduce((sum, p) => sum + (Number(p.price) || 0), 0),
    [properties]
  );

  const saleCount = properties.filter((p) => p.status === "For Sale").length;
  const rentCount = properties.filter((p) => p.status === "For Rent").length;

  const filteredProps = properties.filter((p) => {
    const q = propQuery.trim().toLowerCase();
    const matchQ =
      !q || p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q);
    const matchStatus = propStatusFilter === "All" || p.status === propStatusFilter;
    return matchQ && matchStatus;
  });

  const filteredPros = professionals.filter((p) => {
    const q = proQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    const matchCat = proCatFilter === "All" || p.category === proCatFilter;
    return matchQ && matchCat;
  });

  const filteredVendors = vendors.filter((v) => {
    const q = vendorQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      v.name.toLowerCase().includes(q) ||
      v.location.toLowerCase().includes(q) ||
      pick(v.categoryLabel).toLowerCase().includes(q);
    const matchCat = vendorCatFilter === "All" || v.categoryId === vendorCatFilter;
    return matchQ && matchCat;
  });

  const visibleInquiries =
    inboxChannel === "all"
      ? allInquiries
      : allInquiries.filter((item) => item.channelKey === inboxChannel);

  function handleAdminLogin(e) {
    e.preventDefault();
    const ok = loginAdmin(loginForm.email, loginForm.password);
    setLoginError(!ok);
  }

  // Property submit / edit
  function startEditProperty(prop) {
    setEditingPropId(prop.id);
    setPropForm({
      title: prop.title || "",
      location: prop.location || "",
      type: prop.type || "Tropical Villa",
      status: prop.status || "For Sale",
      price: prop.price || 0,
      buildingArea: prop.buildingArea || 0,
      landArea: prop.landArea || 0,
      bedrooms: prop.bedrooms || 0,
      bathrooms: prop.bathrooms || 0,
      image: prop.images?.[0] || "",
      description: prop.description || "",
    });
  }

  function handlePropertySubmit(e) {
    e.preventDefault();
    if (editingPropId) {
      updatePropertyListing(editingPropId, propForm);
      setEditingPropId(null);
    } else {
      addPropertyListing(propForm);
    }
    setPropForm(EMPTY_PROP);
  }

  // Artisan submit / edit
  function startEditPro(pro) {
    setEditingProId(pro.id);
    setProForm({
      name: pro.name || "",
      category: pro.category || "Building Worker",
      location: pro.location || "",
      experience: pro.experience || "",
      estimatedRate: pro.estimatedRate || "",
      phone: pro.phone || "",
      availability: pick(pro.availability) || "",
      avatar: pro.avatar || "",
      bio: pick(pro.bio) || "",
    });
  }

  function handleProSubmit(e) {
    e.preventDefault();
    if (editingProId) {
      updateProfessionalListing(editingProId, proForm);
      setEditingProId(null);
    } else {
      addProfessionalListing(proForm);
    }
    setProForm(EMPTY_PRO);
  }

  // Vendor submit / edit
  function startEditVendor(v) {
    setEditingVendorId(v.id);
    setVendorForm({
      name: v.name || "",
      categoryId: v.categoryId || "lighting",
      location: v.location || "",
      established: v.established || 2020,
      tagline: pick(v.tagline) || "",
      description: pick(v.description) || "",
      leadTime: pick(v.leadTime) || "",
      minOrder: pick(v.minOrder) || "",
      warranty: pick(v.warranty) || "",
      whatsapp: v.contact?.whatsapp || "",
      email: v.contact?.email || "",
      sampleProduct: v.catalog?.[0]?.name || "",
      samplePrice: v.catalog?.[0]?.priceRange || "",
      image: v.image || "",
    });
  }

  function handleVendorSubmit(e) {
    e.preventDefault();
    const catObj = VENDOR_CATEGORIES.find((c) => c.key === vendorForm.categoryId);
    const categoryLabel = catObj
      ? { en: catObj.en, id: catObj.id }
      : { en: "Lighting", id: "Lampu" };

    if (editingVendorId) {
      updateVendorListing(editingVendorId, {
        ...vendorForm,
        categoryLabel,
        contact: {
          phone: vendorForm.whatsapp,
          whatsapp: vendorForm.whatsapp,
          email: vendorForm.email,
          showroom: vendorForm.location,
        },
      });
      setEditingVendorId(null);
    } else {
      addVendorListing({
        ...vendorForm,
        categoryLabel,
      });
    }
    setVendorForm(EMPTY_VENDOR);
  }

  function handleReviewSubmit(e) {
    e.preventDefault();
    addTestimonial(reviewForm);
    setReviewForm({ name: "", role: "", quote: "" });
  }

  // Login Gate
  if (!adminAuthenticated) {
    return (
      <main className="paper-texture min-h-[82vh] flex items-center justify-center px-6 py-16">
        <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 sm:p-10 max-w-md w-full space-y-6 shadow-xs">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold block">
              {t("admin.badge")}
            </span>
            <h1 className="font-serif text-4xl text-[#2B2623]">
              {t("admin.gateTitle")}
            </h1>
            <p className="text-xs text-[#77736F] leading-relaxed">
              {t("admin.gateSubtitle")}
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] mb-1.5">
                {t("admin.emailLabel")}
              </label>
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={loginForm.email}
                onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm focus:outline-none focus:border-[#B85E40]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] mb-1.5">
                {t("admin.passwordLabel")}
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm((p) => ({ ...p, password: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm focus:outline-none focus:border-[#B85E40]"
              />
            </div>

            {loginError && (
              <p className="text-xs text-[#B85E40] font-semibold">
                {t("admin.invalidCreds")}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
            >
              {t("admin.signInBtn")}
            </button>
          </form>

          <div className="pt-4 border-t border-[#D6C7B0] text-center">
            <Link
              to="/"
              className="inline-block px-4 py-2 rounded-full text-xs text-[#77736F] hover:text-[#2B2623]"
            >
              {t("admin.backToSite")}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const navItems = [
    { id: "overview", label: t("admin.tabOverview") },
    { id: "properties", label: `${t("admin.tabProperties")} (${properties.length})` },
    { id: "services", label: `${t("admin.tabServices")} (${professionals.length})` },
    { id: "vendors", label: `${t("admin.tabVendors")} (${vendors.length})` },
    { id: "inquiries", label: `${t("admin.tabInquiries")} (${allInquiries.length})` },
    { id: "testimonials", label: `${t("admin.tabTestimonials")} (${testimonials.length})` },
  ];

  const statusOptions = [
    { value: "Pending Review", label: t("admin.statusNew") },
    { value: "Contacted", label: t("admin.statusContacted") },
    { value: "Scheduled", label: t("admin.statusScheduled") },
    { value: "Completed", label: t("admin.statusCompleted") },
    { value: "Archived", label: t("admin.statusArchived") },
  ];

  return (
    <main className="paper-texture min-h-screen py-10 sm:py-14 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Studio Admin Sidebar Rail */}
          <aside className="lg:col-span-3 bg-[#33394C] text-[#F3F0E7] rounded-2xl p-6 sm:p-7 lg:sticky lg:top-24 space-y-6">
            <div className="pb-5 border-b border-[#F3F0E7]/15 space-y-1.5">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#D6C7B0] font-semibold block">
                {t("admin.badge")}
              </span>
              <h1 className="font-serif text-3xl text-[#F3F0E7]">
                {t("admin.title")}
              </h1>
              <p className="text-xs text-[#D6C7B0]/85 leading-relaxed">
                projectquadra@gmail.com
              </p>
            </div>

            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`text-left px-4 py-2.5 rounded-xl text-xs font-semibold tracking-[0.04em] transition whitespace-nowrap cursor-pointer ${
                      active
                        ? "bg-[#B85E40] text-[#F3F0E7]"
                        : "text-[#D6C7B0] hover:bg-[#F3F0E7]/10 hover:text-[#F3F0E7]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="pt-5 border-t border-[#F3F0E7]/15 flex flex-col gap-2.5">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-[#F3F0E7]/25 text-xs uppercase tracking-[0.14em] text-[#F3F0E7] hover:border-[#D6C7B0] transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {t("admin.backToSite")}
              </Link>
              <button
                type="button"
                onClick={logoutAdmin}
                className="w-full py-2.5 rounded-full bg-[#F3F0E7]/10 text-xs uppercase tracking-[0.14em] font-semibold text-[#D6C7B0] hover:bg-[#B85E40] hover:text-[#F3F0E7] transition cursor-pointer"
              >
                {t("admin.logout")}
              </button>
            </div>
          </aside>

          {/* Main Workspace */}
          <div className="lg:col-span-9 space-y-8">
            {/* OVERVIEW TAB */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* KPI Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      label: t("admin.totalProperties"),
                      value: properties.length,
                      meta: `${saleCount} ${t("common.forSale")} · ${rentCount} ${t("common.forRent")}`,
                      tab: "properties",
                    },
                    {
                      label: t("admin.totalArtisans"),
                      value: professionals.length,
                      meta: `${new Set(professionals.map((p) => p.category)).size} ${pick("trades", "bidang")}`,
                      tab: "services",
                    },
                    {
                      label: t("admin.totalVendors"),
                      value: vendors.length,
                      meta: `${vendors.reduce((s, v) => s + (v.catalog?.length || 0), 0)} ${pick("catalog items", "item katalog")}`,
                      tab: "vendors",
                    },
                    {
                      label: t("admin.totalInquiries"),
                      value: allInquiries.length,
                      meta: `${inquiryChannels.filter((c) => c.items.length > 0).length} ${pick("active channels", "kanal aktif")}`,
                      tab: "inquiries",
                    },
                  ].map((kpi) => (
                    <button
                      key={kpi.label}
                      type="button"
                      onClick={() => setActiveTab(kpi.tab)}
                      className="text-left bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-5 space-y-2 hover:border-[#B85E40] transition cursor-pointer"
                    >
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#77736F] block">
                        {kpi.label}
                      </span>
                      <strong className="font-serif text-4xl font-semibold text-[#2B2623] block">
                        {kpi.value}
                      </strong>
                      <span className="text-[11px] text-[#B85E40] font-medium block">
                        {kpi.meta}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Portfolio Valuation Banner */}
                <section className="terracotta-texture text-[#F3F0E7] rounded-2xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#F3F0E7]/80">
                      {t("admin.portfolioValue")}
                    </span>
                    <p className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
                      {formatIDR(saleValuation)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("properties")}
                    className="px-5 py-2.5 rounded-full bg-[#F3F0E7] text-[#2B2623] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#D6C7B0] transition self-start sm:self-auto cursor-pointer"
                  >
                    {t("admin.tabProperties")}
                  </button>
                </section>

                {/* Ecosystem Mix & Recent Inquiries */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <section className="lg:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-4">
                    <h2 className="font-serif text-2xl text-[#2B2623]">
                      {t("admin.ecosystemMix")}
                    </h2>
                    <div className="space-y-3">
                      {inquiryChannels.map((ch) => {
                        const pct = allInquiries.length
                          ? Math.round((ch.items.length / allInquiries.length) * 100)
                          : 0;
                        return (
                          <div key={ch.key} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-[#2B2623] font-medium">{ch.label}</span>
                              <span className="text-[#77736F]">{ch.items.length}</span>
                            </div>
                            <div className="h-2 rounded-full bg-[#F3F0E7] overflow-hidden border border-[#D6C7B0]/50">
                              <div
                                style={{ width: `${pct}%` }}
                                className="h-full bg-[#B85E40] transition-all"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  <section className="lg:col-span-7 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-serif text-2xl text-[#2B2623]">
                        {t("admin.recentActivity")}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab("inquiries")}
                        className="text-xs uppercase tracking-[0.14em] font-semibold text-[#B85E40] hover:underline cursor-pointer"
                      >
                        {t("admin.openInbox")}
                      </button>
                    </div>
                    {allInquiries.length === 0 ? (
                      <p className="text-sm text-[#77736F] py-6">
                        {t("admin.emptyInquiries")}
                      </p>
                    ) : (
                      <div className="divide-y divide-[#D6C7B0]/70">
                        {allInquiries.slice(0, 5).map((item) => (
                          <div key={`${item.channelKey}-${item.id}`} className="py-3 flex items-start justify-between gap-4 text-xs">
                            <div className="space-y-0.5">
                              <span className="text-[10px] uppercase tracking-[0.14em] text-[#B85E40] font-semibold">
                                {item.channelLabel}
                              </span>
                              <p className="font-semibold text-[#2B2623]">
                                {item.name || "Client"} ·{" "}
                                {item.propertyTitle ||
                                  item.vendorName ||
                                  item.professionalName ||
                                  item.topic ||
                                  item.docType}
                              </p>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-[#F3F0E7] border border-[#D6C7B0] text-[11px] text-[#33394C] shrink-0">
                              {item.status || "New"}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                </div>
              </div>
            )}

            {/* PROPERTIES TAB */}
            {activeTab === "properties" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                <div className="xl:col-span-7 space-y-4">
                  <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1 flex items-center">
                      <Search className="w-4 h-4 text-[#77736F] absolute left-3.5" />
                      <input
                        type="text"
                        value={propQuery}
                        onChange={(e) => setPropQuery(e.target.value)}
                        placeholder={t("properties.searchPlaceholder")}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                      />
                    </div>
                    <select
                      value={propStatusFilter}
                      onChange={(e) => setPropStatusFilter(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    >
                      <option value="All">{t("common.all")}</option>
                      <option value="For Sale">{t("common.forSale")}</option>
                      <option value="For Rent">{t("common.forRent")}</option>
                    </select>
                  </div>

                  {filteredProps.map((prop) => (
                    <div
                      key={prop.id}
                      className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-5 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={prop.images[0]}
                            alt={prop.title}
                            className="w-24 h-20 rounded-xl object-cover shrink-0 border border-[#D6C7B0]"
                          />
                          <div>
                            <span className="text-[10px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                              {prop.status} · {prop.type}
                            </span>
                            <h3 className="font-serif text-2xl text-[#2B2623]">
                              {prop.title}
                            </h3>
                            <p className="text-xs text-[#77736F]">
                              {prop.location} · {prop.buildingArea}m² / {prop.landArea}m² ·{" "}
                              {formatIDR(prop.price, prop.status === "For Rent")}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#D6C7B0]/60">
                        <Link
                          to={`/properties/${prop.id}`}
                          className="px-3.5 py-1.5 rounded-full border border-[#D6C7B0] text-xs font-semibold text-[#33394C] hover:border-[#33394C]"
                        >
                          {t("admin.viewLive")}
                        </Link>
                        <button
                          type="button"
                          onClick={() => startEditProperty(prop)}
                          className="px-3.5 py-1.5 rounded-full border border-[#33394C] text-xs font-semibold text-[#33394C] hover:bg-[#33394C] hover:text-[#F3F0E7] transition cursor-pointer"
                        >
                          {t("admin.edit")}
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePropertyStatus(prop.id)}
                          className="px-3.5 py-1.5 rounded-full border border-[#D6C7B0] text-xs font-semibold text-[#77736F] hover:text-[#2B2623] cursor-pointer"
                        >
                          {t("admin.toggleStatus")}
                        </button>
                        <button
                          type="button"
                          onClick={() => deletePropertyListing(prop.id)}
                          className="px-3.5 py-1.5 rounded-full border border-[#B85E40]/40 text-xs font-semibold text-[#B85E40] hover:bg-[#B85E40] hover:text-[#F3F0E7] transition cursor-pointer ml-auto"
                        >
                          {t("admin.delete")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add / Edit Property Form */}
                <form
                  onSubmit={handlePropertySubmit}
                  className="xl:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 sm:p-7 space-y-4 xl:sticky xl:top-24"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl text-[#2B2623]">
                      {editingPropId ? t("admin.editProperty") : t("admin.addProperty")}
                    </h2>
                    {editingPropId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingPropId(null);
                          setPropForm(EMPTY_PROP);
                        }}
                        className="text-xs text-[#77736F] hover:text-[#B85E40] cursor-pointer"
                      >
                        {t("admin.cancelEdit")}
                      </button>
                    )}
                  </div>

                  {propForm.image && (
                    <img
                      src={propForm.image}
                      alt="Preview"
                      className="w-full h-36 object-cover rounded-xl border border-[#D6C7B0]"
                    />
                  )}

                  <input
                    type="text"
                    required
                    placeholder="Property Title"
                    value={propForm.title}
                    onChange={(e) => setPropForm((p) => ({ ...p, title: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Location (e.g. Canggu, Bali)"
                    value={propForm.location}
                    onChange={(e) => setPropForm((p) => ({ ...p, location: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <select
                      value={propForm.type}
                      onChange={(e) => setPropForm((p) => ({ ...p, type: e.target.value }))}
                      className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    >
                      <option>Tropical Villa</option>
                      <option>Modern Residence</option>
                      <option>Penthouse</option>
                      <option>Land</option>
                    </select>
                    <select
                      value={propForm.status}
                      onChange={(e) => setPropForm((p) => ({ ...p, status: e.target.value }))}
                      className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    >
                      <option value="For Sale">For Sale</option>
                      <option value="For Rent">For Rent</option>
                    </select>
                  </div>
                  <input
                    type="number"
                    required
                    placeholder="Price (IDR)"
                    value={propForm.price}
                    onChange={(e) => setPropForm((p) => ({ ...p, price: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <input
                      type="number"
                      placeholder="Build m²"
                      value={propForm.buildingArea}
                      onChange={(e) =>
                        setPropForm((p) => ({ ...p, buildingArea: e.target.value }))
                      }
                      className="px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                    />
                    <input
                      type="number"
                      placeholder="Land m²"
                      value={propForm.landArea}
                      onChange={(e) =>
                        setPropForm((p) => ({ ...p, landArea: e.target.value }))
                      }
                      className="px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                    />
                    <input
                      type="number"
                      placeholder="Beds"
                      value={propForm.bedrooms}
                      onChange={(e) =>
                        setPropForm((p) => ({ ...p, bedrooms: e.target.value }))
                      }
                      className="px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                    />
                    <input
                      type="number"
                      placeholder="Baths"
                      value={propForm.bathrooms}
                      onChange={(e) =>
                        setPropForm((p) => ({ ...p, bathrooms: e.target.value }))
                      }
                      className="px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                    />
                  </div>
                  <input
                    type="url"
                    placeholder="Image URL (optional)"
                    value={propForm.image}
                    onChange={(e) => setPropForm((p) => ({ ...p, image: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <textarea
                    rows="3"
                    placeholder="Architectural description..."
                    value={propForm.description}
                    onChange={(e) =>
                      setPropForm((p) => ({ ...p, description: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
                  >
                    {editingPropId ? t("admin.saveChanges") : t("admin.addProperty")}
                  </button>
                </form>
              </div>
            )}

            {/* SERVICES (TUKANG) TAB */}
            {activeTab === "services" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                <div className="xl:col-span-7 space-y-4">
                  <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1 flex items-center">
                      <Search className="w-4 h-4 text-[#77736F] absolute left-3.5" />
                      <input
                        type="text"
                        value={proQuery}
                        onChange={(e) => setProQuery(e.target.value)}
                        placeholder={t("services.searchPlaceholder")}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                      />
                    </div>
                    <select
                      value={proCatFilter}
                      onChange={(e) => setProCatFilter(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    >
                      {SERVICE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {pick(SERVICE_CATEGORY_LABELS[cat] || { en: cat, id: cat })}
                        </option>
                      ))}
                    </select>
                  </div>

                  {filteredPros.map((pro) => (
                    <div
                      key={pro.id}
                      className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-5 space-y-4"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={pro.avatar}
                          alt={pro.name}
                          className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-[#D6C7B0]"
                        />
                        <div className="min-w-0">
                          <span className="text-[10px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                            {pick(SERVICE_CATEGORY_LABELS[pro.category] || { en: pro.category, id: pro.category })}
                          </span>
                          <h3 className="font-serif text-2xl text-[#2B2623]">{pro.name}</h3>
                          <p className="text-xs text-[#77736F]">
                            {pro.location} · {pro.experience} · {pro.estimatedRate}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#D6C7B0]/60">
                        <Link
                          to={`/services/${pro.id}`}
                          className="px-3.5 py-1.5 rounded-full border border-[#D6C7B0] text-xs font-semibold text-[#33394C] hover:border-[#33394C]"
                        >
                          {t("admin.viewLive")}
                        </Link>
                        <button
                          type="button"
                          onClick={() => startEditPro(pro)}
                          className="px-3.5 py-1.5 rounded-full border border-[#33394C] text-xs font-semibold text-[#33394C] hover:bg-[#33394C] hover:text-[#F3F0E7] transition cursor-pointer"
                        >
                          {t("admin.edit")}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProfessionalListing(pro.id)}
                          className="px-3.5 py-1.5 rounded-full border border-[#B85E40]/40 text-xs font-semibold text-[#B85E40] hover:bg-[#B85E40] hover:text-[#F3F0E7] transition cursor-pointer ml-auto"
                        >
                          {t("admin.delete")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add / Edit Artisan Form */}
                <form
                  onSubmit={handleProSubmit}
                  className="xl:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 sm:p-7 space-y-4 xl:sticky xl:top-24"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl text-[#2B2623]">
                      {editingProId ? t("admin.editArtisan") : t("admin.addArtisan")}
                    </h2>
                    {editingProId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProId(null);
                          setProForm(EMPTY_PRO);
                        }}
                        className="text-xs text-[#77736F] hover:text-[#B85E40] cursor-pointer"
                      >
                        {t("admin.cancelEdit")}
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="Artisan / Crew Name"
                    value={proForm.name}
                    onChange={(e) => setProForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <select
                    value={proForm.category}
                    onChange={(e) => setProForm((p) => ({ ...p, category: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  >
                    {SERVICE_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {pick(SERVICE_CATEGORY_LABELS[cat] || { en: cat, id: cat })}
                      </option>
                    ))}
                  </select>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Location"
                      value={proForm.location}
                      onChange={(e) => setProForm((p) => ({ ...p, location: e.target.value }))}
                      className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Experience (e.g. 10 years)"
                      value={proForm.experience}
                      onChange={(e) =>
                        setProForm((p) => ({ ...p, experience: e.target.value }))
                      }
                      className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Estimated Rate"
                      value={proForm.estimatedRate}
                      onChange={(e) =>
                        setProForm((p) => ({ ...p, estimatedRate: e.target.value }))
                      }
                      className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    />
                    <input
                      type="tel"
                      placeholder="Phone / WhatsApp"
                      value={proForm.phone}
                      onChange={(e) => setProForm((p) => ({ ...p, phone: e.target.value }))}
                      className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Availability (e.g. Available Immediately)"
                    value={proForm.availability}
                    onChange={(e) =>
                      setProForm((p) => ({ ...p, availability: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <input
                    type="url"
                    placeholder="Avatar URL (optional)"
                    value={proForm.avatar}
                    onChange={(e) => setProForm((p) => ({ ...p, avatar: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <textarea
                    rows="3"
                    required
                    placeholder="Skills & scope of work..."
                    value={proForm.bio}
                    onChange={(e) => setProForm((p) => ({ ...p, bio: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
                  >
                    {editingProId ? t("admin.saveChanges") : t("admin.addArtisan")}
                  </button>
                </form>
              </div>
            )}

            {/* VENDORS TAB */}
            {activeTab === "vendors" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                <div className="xl:col-span-7 space-y-4">
                  <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-4 flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1 flex items-center">
                      <Search className="w-4 h-4 text-[#77736F] absolute left-3.5" />
                      <input
                        type="text"
                        value={vendorQuery}
                        onChange={(e) => setVendorQuery(e.target.value)}
                        placeholder={t("vendors.searchPlaceholder")}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                      />
                    </div>
                    <select
                      value={vendorCatFilter}
                      onChange={(e) => setVendorCatFilter(e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    >
                      {VENDOR_CATEGORIES.map((c) => (
                        <option key={c.key} value={c.key}>
                          {pick(c)}
                        </option>
                      ))}
                    </select>
                  </div>

                  {filteredVendors.map((v) => (
                    <div
                      key={v.id}
                      className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-5 space-y-4"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={v.image}
                          alt={v.name}
                          className="w-24 h-16 rounded-xl object-cover shrink-0 border border-[#D6C7B0]"
                        />
                        <div className="min-w-0">
                          <span className="text-[10px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                            {pick(v.categoryLabel)}
                          </span>
                          <h3 className="font-serif text-2xl text-[#2B2623]">{v.name}</h3>
                          <p className="text-xs text-[#77736F]">
                            {v.location} · Est. {v.established} · {v.catalog?.length || 0} SKUs
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#D6C7B0]/60">
                        <Link
                          to={`/vendors/${v.id}`}
                          className="px-3.5 py-1.5 rounded-full border border-[#D6C7B0] text-xs font-semibold text-[#33394C] hover:border-[#33394C]"
                        >
                          {t("admin.viewLive")}
                        </Link>
                        <button
                          type="button"
                          onClick={() => startEditVendor(v)}
                          className="px-3.5 py-1.5 rounded-full border border-[#33394C] text-xs font-semibold text-[#33394C] hover:bg-[#33394C] hover:text-[#F3F0E7] transition cursor-pointer"
                        >
                          {t("admin.edit")}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteVendorListing(v.id)}
                          className="px-3.5 py-1.5 rounded-full border border-[#B85E40]/40 text-xs font-semibold text-[#B85E40] hover:bg-[#B85E40] hover:text-[#F3F0E7] transition cursor-pointer ml-auto"
                        >
                          {t("admin.delete")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add / Edit Vendor Form */}
                <form
                  onSubmit={handleVendorSubmit}
                  className="xl:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 sm:p-7 space-y-3.5 xl:sticky xl:top-24"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl text-[#2B2623]">
                      {editingVendorId ? t("admin.editVendor") : t("admin.addVendor")}
                    </h2>
                    {editingVendorId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingVendorId(null);
                          setVendorForm(EMPTY_VENDOR);
                        }}
                        className="text-xs text-[#77736F] hover:text-[#B85E40] cursor-pointer"
                      >
                        {t("admin.cancelEdit")}
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="Vendor Name"
                    value={vendorForm.name}
                    onChange={(e) => setVendorForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <select
                    value={vendorForm.categoryId}
                    onChange={(e) =>
                      setVendorForm((p) => ({ ...p, categoryId: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  >
                    {VENDOR_CATEGORIES.filter((c) => c.key !== "All").map((c) => (
                      <option key={c.key} value={c.key}>
                        {pick(c)}
                      </option>
                    ))}
                  </select>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Location"
                      value={vendorForm.location}
                      onChange={(e) =>
                        setVendorForm((p) => ({ ...p, location: e.target.value }))
                      }
                      className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    />
                    <input
                      type="number"
                      placeholder="Established Year"
                      value={vendorForm.established}
                      onChange={(e) =>
                        setVendorForm((p) => ({ ...p, established: e.target.value }))
                      }
                      className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Short Tagline"
                    value={vendorForm.tagline}
                    onChange={(e) =>
                      setVendorForm((p) => ({ ...p, tagline: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <textarea
                    rows="2"
                    placeholder="Company profile description..."
                    value={vendorForm.description}
                    onChange={(e) =>
                      setVendorForm((p) => ({ ...p, description: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Lead Time"
                      value={vendorForm.leadTime}
                      onChange={(e) =>
                        setVendorForm((p) => ({ ...p, leadTime: e.target.value }))
                      }
                      className="px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Minimum Order"
                      value={vendorForm.minOrder}
                      onChange={(e) =>
                        setVendorForm((p) => ({ ...p, minOrder: e.target.value }))
                      }
                      className="px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="WhatsApp"
                      value={vendorForm.whatsapp}
                      onChange={(e) =>
                        setVendorForm((p) => ({ ...p, whatsapp: e.target.value }))
                      }
                      className="px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={vendorForm.email}
                      onChange={(e) =>
                        setVendorForm((p) => ({ ...p, email: e.target.value }))
                      }
                      className="px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                    />
                  </div>
                  {!editingVendorId && (
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Sample Product"
                        value={vendorForm.sampleProduct}
                        onChange={(e) =>
                          setVendorForm((p) => ({ ...p, sampleProduct: e.target.value }))
                        }
                        className="px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Price Range"
                        value={vendorForm.samplePrice}
                        onChange={(e) =>
                          setVendorForm((p) => ({ ...p, samplePrice: e.target.value }))
                        }
                        className="px-3 py-2 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
                      />
                    </div>
                  )}
                  <input
                    type="url"
                    placeholder="Cover Image URL (optional)"
                    value={vendorForm.image}
                    onChange={(e) => setVendorForm((p) => ({ ...p, image: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
                  >
                    {editingVendorId ? t("admin.saveChanges") : t("admin.addVendor")}
                  </button>
                </form>
              </div>
            )}

            {/* INQUIRIES INBOX TAB */}
            {activeTab === "inquiries" && (
              <div className="space-y-6">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setInboxChannel("all")}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                      inboxChannel === "all"
                        ? "bg-[#33394C] text-[#F3F0E7]"
                        : "bg-[#FAF8F3] border border-[#D6C7B0] text-[#77736F]"
                    }`}
                  >
                    {t("admin.allChannels")} ({allInquiries.length})
                  </button>
                  {inquiryChannels.map((ch) => (
                    <button
                      key={ch.key}
                      type="button"
                      onClick={() => setInboxChannel(ch.key)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                        inboxChannel === ch.key
                          ? "bg-[#33394C] text-[#F3F0E7]"
                          : "bg-[#FAF8F3] border border-[#D6C7B0] text-[#77736F]"
                      }`}
                    >
                      {ch.label} ({ch.items.length})
                    </button>
                  ))}
                </div>

                {visibleInquiries.length === 0 ? (
                  <div className="bg-[#FAF8F3] border border-dashed border-[#D6C7B0] rounded-2xl p-12 text-center">
                    <p className="font-serif text-2xl text-[#2B2623]">
                      {t("admin.emptyInquiries")}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {visibleInquiries.map((item) => (
                      <article
                        key={`${item.channelKey}-${item.id}`}
                        className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <span className="text-[10px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                              {item.channelLabel}
                              {item.createdAt ? ` · ${item.createdAt}` : ""}
                            </span>
                            <h3 className="font-serif text-2xl text-[#2B2623]">
                              {item.name || "Client"}
                            </h3>
                            <p className="text-xs text-[#77736F]">
                              {[item.email, item.phone, item.date || item.preferredDate]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <select
                              value={item.status || "Pending Review"}
                              onChange={(e) =>
                                updateInquiryStatus(
                                  item.channelKey,
                                  item.id,
                                  e.target.value
                                )
                              }
                              className="px-3 py-1.5 rounded-full bg-[#F3F0E7] border border-[#D6C7B0] text-xs font-semibold text-[#33394C]"
                            >
                              {statusOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => deleteInquiry(item.channelKey, item.id)}
                              className="px-3 py-1.5 rounded-full border border-[#B85E40]/40 text-xs font-semibold text-[#B85E40] hover:bg-[#B85E40] hover:text-[#F3F0E7] transition cursor-pointer"
                            >
                              {t("admin.delete")}
                            </button>
                          </div>
                        </div>

                        {(item.propertyTitle ||
                          item.vendorName ||
                          item.professionalName ||
                          item.topic ||
                          item.docType ||
                          item.category) && (
                          <p className="text-xs font-semibold text-[#33394C]">
                            {item.propertyTitle ||
                              item.vendorName ||
                              item.professionalName ||
                              item.topic ||
                              item.docType ||
                              item.category}
                          </p>
                        )}

                        {(item.scope || item.notes || item.message) && (
                          <p className="text-sm text-[#2B2623]/85 bg-[#F3F0E7] border border-[#D6C7B0]/60 rounded-xl p-3.5">
                            {item.scope || item.notes || item.message}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TESTIMONIALS TAB */}
            {activeTab === "testimonials" && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                <div className="xl:col-span-7 space-y-4">
                  {testimonials.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-3"
                    >
                      <p className="font-serif italic text-xl text-[#2B2623] leading-relaxed">
                        “{item.quote}”
                      </p>
                      <div className="flex items-center justify-between pt-3 border-t border-[#D6C7B0]/60">
                        <div>
                          <strong className="text-sm text-[#2B2623] block">
                            {item.name}
                          </strong>
                          <span className="text-xs text-[#77736F]">{item.role}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteTestimonial(item.id)}
                          className="px-3.5 py-1.5 rounded-full border border-[#B85E40]/40 text-xs font-semibold text-[#B85E40] hover:bg-[#B85E40] hover:text-[#F3F0E7] transition cursor-pointer"
                        >
                          {t("admin.delete")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleReviewSubmit}
                  className="xl:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 sm:p-7 space-y-4 xl:sticky xl:top-24"
                >
                  <h2 className="font-serif text-2xl text-[#2B2623]">
                    {t("admin.addTestimonial")}
                  </h2>
                  <input
                    type="text"
                    required
                    placeholder={t("testimonials.nameLabel")}
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <input
                    type="text"
                    placeholder={t("testimonials.roleLabel")}
                    value={reviewForm.role}
                    onChange={(e) => setReviewForm((p) => ({ ...p, role: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <textarea
                    rows="4"
                    required
                    placeholder={t("testimonials.quoteLabel")}
                    value={reviewForm.quote}
                    onChange={(e) => setReviewForm((p) => ({ ...p, quote: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
                  >
                    {t("admin.addTestimonial")}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
