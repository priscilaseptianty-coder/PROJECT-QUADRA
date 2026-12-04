import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Building2,
  Hammer,
  Store,
  Inbox,
  LogOut,
  ArrowLeft,
  Trash2,
  Plus,
  RefreshCw,
} from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatIDR } from "../data/properties.js";
import { SERVICE_CATEGORIES } from "../data/services.js";
import { VENDOR_CATEGORIES } from "../data/vendors.js";

export default function AdminPage() {
  const {
    properties,
    professionals,
    vendors,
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
    deletePropertyListing,
    togglePropertyStatus,
    addProfessionalListing,
    deleteProfessionalListing,
    addVendorListing,
    deleteVendorListing,
  } = useAtelier();
  const { t, pick } = useLanguage();

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const [newProp, setNewProp] = useState({
    title: "",
    location: "",
    type: "Tropical Villa",
    status: "For Sale",
    price: 7500000000,
    buildingArea: 320,
    landArea: 500,
    bedrooms: 3,
    bathrooms: 3,
    description: "Curated tropical architecture property.",
  });

  const [newPro, setNewPro] = useState({
    name: "",
    category: "Building Worker",
    location: "Jakarta Selatan",
    experience: "8 years",
    estimatedRate: "IDR 250.000 / day",
    phone: "+62 812-0000-000",
    bio: "",
  });

  const [newVendor, setNewVendor] = useState({
    name: "",
    categoryId: "lighting",
    location: "Jakarta Selatan",
    established: 2020,
    tagline: "",
    sampleProduct: "",
    samplePrice: "IDR 350.000 – 1.200.000",
    whatsapp: "+62 812-0000-123",
  });

  const totalInquiries =
    visitRequests.length +
    quoteRequests.length +
    vendorInquiries.length +
    architectConsults.length +
    legalBriefs.length +
    contactMessages.length;

  function handleAdminLogin(e) {
    e.preventDefault();
    const ok = loginAdmin(loginForm.email, loginForm.password);
    setLoginError(!ok);
  }

  function handleAddProperty(e) {
    e.preventDefault();
    addPropertyListing({
      ...newProp,
      price: Number(newProp.price),
      buildingArea: Number(newProp.buildingArea),
      landArea: Number(newProp.landArea),
      bedrooms: Number(newProp.bedrooms),
      bathrooms: Number(newProp.bathrooms),
    });
    setNewProp({
      ...newProp,
      title: "",
      location: "",
    });
  }

  function handleAddProfessional(e) {
    e.preventDefault();
    addProfessionalListing(newPro);
    setNewPro({
      name: "",
      category: "Building Worker",
      location: "Jakarta Selatan",
      experience: "8 years",
      estimatedRate: "IDR 250.000 / day",
      phone: "+62 812-0000-000",
      bio: "",
    });
  }

  function handleAddVendor(e) {
    e.preventDefault();
    const catObj = VENDOR_CATEGORIES.find((c) => c.key === newVendor.categoryId);
    addVendorListing({
      ...newVendor,
      categoryLabel: catObj ? { en: catObj.en, id: catObj.id } : { en: "Lighting", id: "Lampu" },
    });
    setNewVendor({
      name: "",
      categoryId: "lighting",
      location: "Jakarta Selatan",
      established: 2020,
      tagline: "",
      sampleProduct: "",
      samplePrice: "IDR 350.000 – 1.200.000",
      whatsapp: "+62 812-0000-123",
    });
  }

  if (!adminAuthenticated) {
    return (
      <main className="paper-texture min-h-[80vh] flex items-center justify-center px-6 py-16">
        <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 sm:p-10 max-w-md w-full space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#33394C] text-[#F3F0E7] flex items-center justify-center mx-auto mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#B85E40] font-semibold">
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
                placeholder="admin@atelierproperty.id"
                value={loginForm.email}
                onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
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
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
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

          <div className="pt-4 border-t border-[#D6C7B0] text-center space-y-3">
            <p className="text-[11px] text-[#77736F]">{t("admin.demoHint")}</p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setLoginForm({
                    email: "admin@atelierproperty.id",
                    password: "atelier2026",
                  });
                  setLoginError(false);
                }}
                className="px-4 py-2 rounded-full border border-[#D6C7B0] text-xs font-semibold text-[#33394C] hover:border-[#B85E40] cursor-pointer"
              >
                {t("admin.useDemo")}
              </button>
              <Link
                to="/"
                className="px-4 py-2 rounded-full text-xs text-[#77736F] hover:text-[#2B2623]"
              >
                {t("admin.backToSite")}
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const tabs = [
    { id: "overview", label: t("admin.tabOverview"), icon: ShieldCheck },
    { id: "properties", label: t("admin.tabProperties"), icon: Building2 },
    { id: "services", label: t("admin.tabServices"), icon: Hammer },
    { id: "vendors", label: t("admin.tabVendors"), icon: Store },
    { id: "inquiries", label: `${t("admin.tabInquiries")} (${totalInquiries})`, icon: Inbox },
  ];

  return (
    <main className="paper-texture min-h-screen py-14 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Top Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#77736F] hover:text-[#B85E40] mb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {t("admin.backToSite")}
            </Link>
            <span className="block text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
              {t("admin.badge")}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-1">
              {t("admin.title")}
            </h1>
            <p className="text-sm text-[#77736F] mt-2 max-w-2xl">
              {t("admin.subtitle")}
            </p>
          </div>

          <button
            type="button"
            onClick={logoutAdmin}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#33394C] text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] hover:bg-[#33394C] hover:text-[#F3F0E7] transition self-start lg:self-auto cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            {t("admin.logout")}
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-[#33394C] text-[#F3F0E7]"
                    : "bg-[#FAF8F3] border border-[#D6C7B0] text-[#77736F] hover:border-[#B85E40] hover:text-[#2B2623]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: t("admin.totalProperties"), value: properties.length, icon: Building2 },
                { label: t("admin.totalArtisans"), value: professionals.length, icon: Hammer },
                { label: t("admin.totalVendors"), value: vendors.length, icon: Store },
                { label: t("admin.totalInquiries"), value: totalInquiries, icon: Inbox },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-2"
                  >
                    <Icon className="w-5 h-5 text-[#B85E40]" />
                    <p className="text-xs uppercase tracking-[0.16em] text-[#77736F]">
                      {stat.label}
                    </p>
                    <p className="font-serif text-4xl font-semibold text-[#2B2623]">
                      {stat.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-2">
                <span className="text-xs uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                  Visit &amp; Quote Requests
                </span>
                <p className="font-serif text-2xl text-[#2B2623]">
                  {visitRequests.length} Visits · {quoteRequests.length} Quotes
                </p>
              </div>
              <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-2">
                <span className="text-xs uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                  Advisory Sessions
                </span>
                <p className="font-serif text-2xl text-[#2B2623]">
                  {architectConsults.length} Architect · {legalBriefs.length} Legal SHM
                </p>
              </div>
              <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-2">
                <span className="text-xs uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                  Vendor &amp; Concierge
                </span>
                <p className="font-serif text-2xl text-[#2B2623]">
                  {vendorInquiries.length} Vendors · {contactMessages.length} Messages
                </p>
              </div>
            </div>
          </div>
        )}

        {/* PROPERTIES TAB */}
        {activeTab === "properties" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {properties.map((prop) => (
                <div
                  key={prop.id}
                  className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={prop.images[0]}
                      alt={prop.title}
                      className="w-20 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                        {prop.status} · {prop.type}
                      </span>
                      <h3 className="font-serif text-2xl text-[#2B2623]">{prop.title}</h3>
                      <p className="text-xs text-[#77736F]">
                        {prop.location} · {formatIDR(prop.price, prop.status === "For Rent")}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => togglePropertyStatus(prop.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#D6C7B0] text-xs font-semibold text-[#33394C] hover:border-[#B85E40] cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      {t("admin.toggleStatus")}
                    </button>
                    <button
                      type="button"
                      onClick={() => deletePropertyListing(prop.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#B85E40]/40 text-xs font-semibold text-[#B85E40] hover:bg-[#B85E40] hover:text-[#F3F0E7] cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      {t("admin.delete")}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleAddProperty}
              className="lg:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-4"
            >
              <h2 className="font-serif text-2xl text-[#2B2623] flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#B85E40]" />
                {t("admin.addProperty")}
              </h2>
              <input
                type="text"
                required
                placeholder="Property Title"
                value={newProp.title}
                onChange={(e) => setNewProp((p) => ({ ...p, title: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <input
                type="text"
                required
                placeholder="Location (e.g. Canggu, Bali)"
                value={newProp.location}
                onChange={(e) => setNewProp((p) => ({ ...p, location: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newProp.type}
                  onChange={(e) => setNewProp((p) => ({ ...p, type: e.target.value }))}
                  className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                >
                  <option>Tropical Villa</option>
                  <option>Modern Residence</option>
                  <option>Penthouse</option>
                  <option>Land</option>
                </select>
                <select
                  value={newProp.status}
                  onChange={(e) => setNewProp((p) => ({ ...p, status: e.target.value }))}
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
                value={newProp.price}
                onChange={(e) => setNewProp((p) => ({ ...p, price: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  placeholder="Building m²"
                  value={newProp.buildingArea}
                  onChange={(e) =>
                    setNewProp((p) => ({ ...p, buildingArea: e.target.value }))
                  }
                  className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />
                <input
                  type="number"
                  placeholder="Land m²"
                  value={newProp.landArea}
                  onChange={(e) => setNewProp((p) => ({ ...p, landArea: e.target.value }))}
                  className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
              >
                {t("admin.addProperty")}
              </button>
            </form>
          </div>
        )}

        {/* SERVICES (TUKANG) TAB */}
        {activeTab === "services" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {professionals.map((pro) => (
                <div
                  key={pro.id}
                  className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={pro.avatar}
                      alt={pro.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                        {pro.category}
                      </span>
                      <h3 className="font-serif text-2xl text-[#2B2623]">{pro.name}</h3>
                      <p className="text-xs text-[#77736F]">
                        {pro.location} · {pro.estimatedRate}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteProfessionalListing(pro.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#B85E40]/40 text-xs font-semibold text-[#B85E40] hover:bg-[#B85E40] hover:text-[#F3F0E7] cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3 h-3" />
                    {t("admin.delete")}
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleAddProfessional}
              className="lg:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-4"
            >
              <h2 className="font-serif text-2xl text-[#2B2623] flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#B85E40]" />
                {t("admin.addArtisan")}
              </h2>
              <input
                type="text"
                required
                placeholder="Artisan / Crew Name"
                value={newPro.name}
                onChange={(e) => setNewPro((p) => ({ ...p, name: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <select
                value={newPro.category}
                onChange={(e) => setNewPro((p) => ({ ...p, category: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              >
                {SERVICE_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Location"
                  value={newPro.location}
                  onChange={(e) => setNewPro((p) => ({ ...p, location: e.target.value }))}
                  className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Estimated Rate"
                  value={newPro.estimatedRate}
                  onChange={(e) =>
                    setNewPro((p) => ({ ...p, estimatedRate: e.target.value }))
                  }
                  className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />
              </div>
              <textarea
                rows="3"
                required
                placeholder="Skills & work description..."
                value={newPro.bio}
                onChange={(e) => setNewPro((p) => ({ ...p, bio: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
              >
                {t("admin.addArtisan")}
              </button>
            </form>
          </div>
        )}

        {/* VENDORS TAB */}
        {activeTab === "vendors" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              {vendors.map((v) => (
                <div
                  key={v.id}
                  className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={v.image}
                      alt={v.name}
                      className="w-20 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                        {pick(v.categoryLabel)}
                      </span>
                      <h3 className="font-serif text-2xl text-[#2B2623]">{v.name}</h3>
                      <p className="text-xs text-[#77736F]">
                        {v.location} · {pick(v.leadTime)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteVendorListing(v.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#B85E40]/40 text-xs font-semibold text-[#B85E40] hover:bg-[#B85E40] hover:text-[#F3F0E7] cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3 h-3" />
                    {t("admin.delete")}
                  </button>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleAddVendor}
              className="lg:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-4"
            >
              <h2 className="font-serif text-2xl text-[#2B2623] flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#B85E40]" />
                {t("admin.addVendor")}
              </h2>
              <input
                type="text"
                required
                placeholder="Vendor Name"
                value={newVendor.name}
                onChange={(e) => setNewVendor((p) => ({ ...p, name: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <select
                value={newVendor.categoryId}
                onChange={(e) =>
                  setNewVendor((p) => ({ ...p, categoryId: e.target.value }))
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              >
                {VENDOR_CATEGORIES.filter((c) => c.key !== "All").map((c) => (
                  <option key={c.key} value={c.key}>
                    {pick(c)}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                placeholder="Location"
                value={newVendor.location}
                onChange={(e) =>
                  setNewVendor((p) => ({ ...p, location: e.target.value }))
                }
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <input
                type="text"
                required
                placeholder="Tagline / Short Summary"
                value={newVendor.tagline}
                onChange={(e) => setNewVendor((p) => ({ ...p, tagline: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Sample Product"
                  value={newVendor.sampleProduct}
                  onChange={(e) =>
                    setNewVendor((p) => ({ ...p, sampleProduct: e.target.value }))
                  }
                  className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />
                <input
                  type="text"
                  placeholder="Price Range"
                  value={newVendor.samplePrice}
                  onChange={(e) =>
                    setNewVendor((p) => ({ ...p, samplePrice: e.target.value }))
                  }
                  className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
              >
                {t("admin.addVendor")}
              </button>
            </form>
          </div>
        )}

        {/* INQUIRIES TAB */}
        {activeTab === "inquiries" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Property Visit Requests",
                items: visitRequests,
                render: (item) => `${item.propertyTitle} · ${item.name} (${item.date})`,
              },
              {
                title: "Service / Tukang Quote Requests",
                items: quoteRequests,
                render: (item) => `${item.professionalName} · ${item.name} (${item.phone})`,
              },
              {
                title: "Vendor Inquiries",
                items: vendorInquiries,
                render: (item) => `${item.vendorName} · ${item.name} (${item.phone})`,
              },
              {
                title: "Architect Consult Requests",
                items: architectConsults,
                render: (item) => `${item.topic} · ${item.propertyTitle} (${item.name})`,
              },
              {
                title: "Legal & SHM Brief Requests",
                items: legalBriefs,
                render: (item) => `${item.docType} · ${item.propertyTitle} (${item.name})`,
              },
              {
                title: "Concierge Contact Messages",
                items: contactMessages,
                render: (item) => `${item.topic} · ${item.name} (${item.email})`,
              },
            ].map((group) => (
              <section
                key={group.title}
                className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-2xl text-[#2B2623]">{group.title}</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs font-semibold">
                    {group.items.length}
                  </span>
                </div>
                {group.items.length === 0 ? (
                  <p className="text-xs text-[#77736F]">{t("admin.emptyInquiries")}</p>
                ) : (
                  <ul className="space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]/80 p-3.5 text-xs space-y-1"
                      >
                        <p className="font-semibold text-[#2B2623]">{group.render(item)}</p>
                        {(item.scope || item.notes || item.message) && (
                          <p className="text-[#77736F]">
                            {item.scope || item.notes || item.message}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
