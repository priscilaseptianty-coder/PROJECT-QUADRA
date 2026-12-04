import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, BedDouble, Maximize2 } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatIDR } from "../data/properties.js";

export default function PropertiesPage() {
  const { properties } = useAtelier();
  const { t } = useLanguage();

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [propType, setPropType] = useState("All");
  const [minBedrooms, setMinBedrooms] = useState("0");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minBuilding, setMinBuilding] = useState("");
  const [minLand, setMinLand] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const types = ["All", ...new Set(properties.map((p) => p.type))];

  const filtered = properties
    .filter((p) => {
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q);
      const matchStatus = status === "All" || p.status === status;
      const matchType = propType === "All" || p.type === propType;
      const matchBeds = p.bedrooms >= Number(minBedrooms);
      const matchMinPrice = !minPrice || p.price >= Number(minPrice);
      const matchMaxPrice = !maxPrice || p.price <= Number(maxPrice);
      const matchBuild = !minBuilding || p.buildingArea >= Number(minBuilding);
      const matchLand = !minLand || p.landArea >= Number(minLand);
      return (
        matchQuery &&
        matchStatus &&
        matchType &&
        matchBeds &&
        matchMinPrice &&
        matchMaxPrice &&
        matchBuild &&
        matchLand
      );
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return b.yearBuilt - a.yearBuilt;
    });

  function resetFilters() {
    setQuery("");
    setStatus("All");
    setPropType("All");
    setMinBedrooms("0");
    setMinPrice("");
    setMaxPrice("");
    setMinBuilding("");
    setMinLand("");
    setSortBy("newest");
  }

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
            {t("properties.badge")}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2B2623] mt-2">
            {t("properties.title")}
          </h1>
          <p className="text-sm sm:text-base text-[#77736F] mt-3 max-w-2xl">
            {t("properties.subtitle")}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 mb-10 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative flex items-center">
              <Search className="w-4 h-4 text-[#77736F] absolute left-4" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("properties.searchPlaceholder")}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm text-[#2B2623] focus:outline-none focus:border-[#B85E40]"
              />
            </div>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              aria-label="Filter status"
              className="px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm text-[#2B2623]"
            >
              <option value="All">{t("properties.statusAll")}</option>
              <option value="For Sale">{t("common.forSale")}</option>
              <option value="For Rent">{t("common.forRent")}</option>
            </select>

            <select
              value={propType}
              onChange={(e) => setPropType(e.target.value)}
              aria-label="Filter property type"
              className="px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm text-[#2B2623]"
            >
              {types.map((tp) => (
                <option key={tp} value={tp}>
                  {tp === "All" ? t("properties.typeAll") : tp}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder={t("properties.minPrice")}
              className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
            />
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder={t("properties.maxPrice")}
              className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
            />
            <input
              type="number"
              value={minBuilding}
              onChange={(e) => setMinBuilding(e.target.value)}
              placeholder={t("properties.minBuilding")}
              className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
            />
            <input
              type="number"
              value={minLand}
              onChange={(e) => setMinLand(e.target.value)}
              placeholder={t("properties.minLand")}
              className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
            />
            <select
              value={minBedrooms}
              onChange={(e) => setMinBedrooms(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
            >
              <option value="0">{t("properties.anyBeds")}</option>
              <option value="3">3+ {t("properties.bedrooms")}</option>
              <option value="4">4+ {t("properties.bedrooms")}</option>
              <option value="5">5+ {t("properties.bedrooms")}</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-xs"
            >
              <option value="newest">{t("properties.sortNewest")}</option>
              <option value="price-asc">{t("properties.sortAsc")}</option>
              <option value="price-desc">{t("properties.sortDesc")}</option>
            </select>
          </div>

          <div className="flex items-center justify-between text-xs text-[#77736F] pt-1">
            <span>
              {t("properties.showing")} {filtered.length} {t("properties.propertiesUnit")}
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-[#B85E40] font-semibold hover:underline cursor-pointer"
            >
              {t("common.resetFilters")}
            </button>
          </div>
        </div>

        {/* Listing Grid */}
        {filtered.length === 0 ? (
          <div className="bg-[#FAF8F3] border border-dashed border-[#D6C7B0] rounded-2xl p-14 text-center">
            <p className="font-serif text-2xl text-[#2B2623]">
              {t("properties.noMatch")}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-6 py-2.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] cursor-pointer"
            >
              {t("common.resetFilters")}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((prop) => (
              <article
                key={prop.id}
                className="bg-[#FAF8F3] border border-[#D6C7B0]/80 rounded-2xl overflow-hidden flex flex-col group"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Link to={`/properties/${prop.id}`} className="block w-full h-full">
                    <img
                      src={prop.images[0]}
                      alt={prop.title}
                      className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#33394C]/85 text-[#F3F0E7] text-[10px] uppercase tracking-[0.16em] font-semibold">
                    {prop.status === "For Rent"
                      ? t("common.forRent")
                      : t("common.forSale")}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                      {prop.type}
                    </span>
                    <h2 className="font-serif text-2xl text-[#2B2623] mt-1">
                      {prop.title}
                    </h2>
                    <p className="flex items-center gap-1.5 text-sm text-[#77736F] mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#B85E40]" />
                      {prop.location}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#D6C7B0]/70 text-xs text-[#77736F]">
                    <div className="flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5 text-[#33394C]" />
                      <span>{prop.buildingArea}m²</span>
                    </div>
                    <span>
                      {t("properties.landArea").split(" ")[0]} {prop.landArea}m²
                    </span>
                    <div className="flex items-center gap-1">
                      <BedDouble className="w-3.5 h-3.5 text-[#33394C]" />
                      <span>
                        {prop.bedrooms} {t("properties.bedrooms").split(" ")[0]}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="font-serif text-xl font-semibold text-[#2B2623]">
                      {formatIDR(prop.price, prop.status === "For Rent")}
                    </span>
                    <Link
                      to={`/properties/${prop.id}`}
                      className="px-4 py-2.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#B85E40] transition shrink-0"
                    >
                      {t("common.viewDetails")}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
