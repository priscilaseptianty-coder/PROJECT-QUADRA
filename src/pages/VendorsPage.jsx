import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Star, Clock, ArrowRight, Package } from "lucide-react";
import { VENDOR_CATEGORIES } from "../data/vendors.js";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function VendorsPage() {
  const { vendors } = useAtelier();
  const { t, pick } = useLanguage();

  const [categoryId, setCategoryId] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = vendors.filter((vendor) => {
    const matchCat = categoryId === "All" || vendor.categoryId === categoryId;
    const q = query.trim().toLowerCase();
    const catName = pick(vendor.categoryLabel).toLowerCase();
    const tagline = pick(vendor.tagline).toLowerCase();
    const catalogNames = (vendor.catalog || [])
      .map((c) => c.name.toLowerCase())
      .join(" ");
    const matchQuery =
      !q ||
      vendor.name.toLowerCase().includes(q) ||
      vendor.location.toLowerCase().includes(q) ||
      catName.includes(q) ||
      tagline.includes(q) ||
      catalogNames.includes(q);
    return matchCat && matchQuery;
  });

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
            {t("vendors.badge")}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2B2623] mt-2">
            {t("vendors.title")}
          </h1>
          <p className="text-sm sm:text-base text-[#77736F] mt-3 leading-relaxed">
            {t("vendors.subtitle")}
          </p>
        </div>

        {/* Search & Category Filter */}
        <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-5">
          <div className="relative flex items-center max-w-xl">
            <Search className="w-4 h-4 text-[#77736F] absolute left-4" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("vendors.searchPlaceholder")}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm text-[#2B2623] focus:outline-none focus:border-[#B85E40]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {VENDOR_CATEGORIES.map((cat) => {
              const active = categoryId === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setCategoryId(cat.key)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#33394C] text-[#F3F0E7]"
                      : "bg-[#F3F0E7] border border-[#D6C7B0] text-[#77736F] hover:border-[#B85E40] hover:text-[#2B2623]"
                  }`}
                >
                  {pick(cat)}
                </button>
              );
            })}
          </div>
        </section>

        {/* Vendor Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((vendor) => (
            <article
              key={vendor.id}
              className="bg-[#FAF8F3] border border-[#D6C7B0]/85 rounded-2xl overflow-hidden flex flex-col justify-between group hover:border-[#B85E40]/60 transition"
            >
              <div>
                <Link
                  to={`/vendors/${vendor.id}`}
                  className="relative aspect-[16/10] overflow-hidden block"
                >
                  <img
                    src={vendor.image}
                    alt={vendor.name}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#33394C]/90 text-[#F3F0E7] text-[10px] uppercase tracking-[0.15em] font-semibold">
                    {pick(vendor.categoryLabel)}
                  </span>
                </Link>

                <div className="p-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#77736F] mb-1">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-[#B85E40] fill-[#B85E40]" />
                        <strong className="text-[#2B2623]">{vendor.rating}</strong> ({vendor.reviews})
                      </span>
                      <span>
                        {t("vendors.established")} {vendor.established}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl text-[#2B2623]">
                      {vendor.name}
                    </h2>
                    <p className="flex items-center gap-1.5 text-xs text-[#77736F] mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#B85E40]" />
                      {vendor.location}
                    </p>
                  </div>

                  <p className="text-sm text-[#2B2623]/85 leading-relaxed">
                    {pick(vendor.tagline)}
                  </p>

                  {/* Preview items */}
                  <div className="flex flex-wrap gap-1.5">
                    {(vendor.catalog || []).slice(0, 2).map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F3F0E7] border border-[#D6C7B0]/80 text-[11px] text-[#33394C]"
                      >
                        <Package className="w-3 h-3 text-[#B85E40]" />
                        <span className="truncate max-w-[180px]">{item.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#D6C7B0]/60 flex items-center justify-between gap-3">
                <div className="text-xs text-[#77736F]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#B85E40]" />
                    {pick(vendor.leadTime)}
                  </span>
                </div>
                <Link
                  to={`/vendors/${vendor.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#B85E40] transition shrink-0"
                >
                  {t("vendors.detailBtn")}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
