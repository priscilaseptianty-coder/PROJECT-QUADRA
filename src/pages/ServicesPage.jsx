import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Star, Briefcase, ArrowRight } from "lucide-react";
import { SERVICE_CATEGORIES, SERVICE_CATEGORY_LABELS } from "../data/services.js";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import ContactButtons from "../components/ContactButtons.jsx";

export default function ServicesPage() {
  const { professionals, requestQuote } = useAtelier();
  const { t, pick } = useLanguage();

  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    phone: "",
    category: "General Contractor",
    scope: "",
  });

  const filtered = professionals.filter((pro) => {
    const matchCat = category === "All" || pro.category === category;
    const q = query.trim().toLowerCase();
    const bioText = pick(pro.bio).toLowerCase();
    const catLabel = pick(SERVICE_CATEGORY_LABELS[pro.category] || { en: pro.category, id: pro.category }).toLowerCase();
    const matchQuery =
      !q ||
      pro.name.toLowerCase().includes(q) ||
      pro.location.toLowerCase().includes(q) ||
      pro.category.toLowerCase().includes(q) ||
      catLabel.includes(q) ||
      bioText.includes(q);
    return matchCat && matchQuery;
  });

  function handleQuoteSubmit(e) {
    e.preventDefault();
    requestQuote({
      professionalName: "Atelier Property Construction Desk",
      category: quoteForm.category,
      name: quoteForm.name,
      phone: quoteForm.phone,
      scope: quoteForm.scope,
    });
    setQuoteForm({
      name: "",
      phone: "",
      category: "General Contractor",
      scope: "",
    });
  }

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
            {t("services.badge")}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2B2623] mt-2">
            {t("services.title")}
          </h1>
          <p className="text-sm sm:text-base text-[#77736F] mt-3 leading-relaxed">
            {t("services.subtitle")}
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
              placeholder={t("services.searchPlaceholder")}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm text-[#2B2623] focus:outline-none focus:border-[#B85E40]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = category === cat;
              const label = pick(SERVICE_CATEGORY_LABELS[cat] || { en: cat, id: cat });
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#33394C] text-[#F3F0E7]"
                      : "bg-[#F3F0E7] border border-[#D6C7B0] text-[#77736F] hover:border-[#B85E40] hover:text-[#2B2623]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Artisans / Tukang Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((pro) => {
            const catLabel = pick(SERVICE_CATEGORY_LABELS[pro.category] || { en: pro.category, id: pro.category });
            return (
              <article
                key={pro.id}
                className="bg-[#FAF8F3] border border-[#D6C7B0]/85 rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-[#B85E40]/60 transition"
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={pro.avatar}
                      alt={pro.name}
                      className="w-16 h-16 rounded-2xl object-cover border border-[#D6C7B0] shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#B85E40]/12 text-[#B85E40] text-[10px] uppercase tracking-[0.14em] font-semibold">
                        {catLabel}
                      </span>
                      <h2 className="font-serif text-2xl text-[#2B2623] mt-1 leading-snug">
                        {pro.name}
                      </h2>
                      <p className="flex items-center gap-1.5 text-xs text-[#77736F] mt-1">
                        <MapPin className="w-3.5 h-3.5 text-[#B85E40] shrink-0" />
                        {pro.location}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#2B2623]/85 leading-relaxed line-clamp-3">
                    {pick(pro.bio)}
                  </p>

                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#D6C7B0]/70 text-xs">
                    <div>
                      <span className="text-[#77736F] block">{t("common.rating")}</span>
                      <strong className="inline-flex items-center gap-1 text-[#2B2623] mt-0.5">
                        <Star className="w-3.5 h-3.5 text-[#B85E40] fill-[#B85E40]" />
                        {pro.rating} ({pro.reviews})
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#77736F] block">{t("common.experience")}</span>
                      <strong className="inline-flex items-center gap-1 text-[#2B2623] mt-0.5">
                        <Briefcase className="w-3.5 h-3.5 text-[#33394C]" />
                        {pro.experience}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#77736F] block">{t("services.availability")}</span>
                      <strong className="text-[#2B2623] mt-0.5 block truncate">
                        {pick(pro.availability)}
                      </strong>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#77736F] block">
                      {t("services.estimatedRate")}
                    </span>
                    <strong className="font-serif text-lg text-[#2B2623]">
                      {pro.estimatedRate}
                    </strong>
                  </div>
                  <Link
                    to={`/services/${pro.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#B85E40] transition shrink-0"
                  >
                    {t("services.detailBtn")}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        {/* Studio Quote & Direct Contact */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 space-y-5">
            <p className="font-dm-sans font-normal text-lg sm:text-xl text-[#2B2623] leading-relaxed">
              {t("home.servicesQuote")}
            </p>
            <p className="text-sm text-[#77736F] leading-relaxed">
              {t("home.servicesPrompt")}
            </p>
            <ContactButtons className="pt-4" />
          </div>

          <div className="lg:col-span-7 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8">
            <h2 className="font-serif text-3xl text-[#2B2623] mb-2">
              {t("services.generalFormTitle")}
            </h2>
            <p className="text-sm text-[#77736F] mb-6">
              {t("services.generalFormSub")}
            </p>

            <form onSubmit={handleQuoteSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder={t("properties.yourName")}
                  value={quoteForm.name}
                  onChange={(e) =>
                    setQuoteForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder={t("services.phonePlaceholder")}
                  value={quoteForm.phone}
                  onChange={(e) =>
                    setQuoteForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />
              </div>

              <select
                value={quoteForm.category}
                onChange={(e) =>
                  setQuoteForm((p) => ({ ...p, category: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              >
                {SERVICE_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {pick(SERVICE_CATEGORY_LABELS[cat] || { en: cat, id: cat })}
                  </option>
                ))}
              </select>

              <textarea
                rows="4"
                required
                placeholder={t("services.scopePlaceholder")}
                value={quoteForm.scope}
                onChange={(e) =>
                  setQuoteForm((p) => ({ ...p, scope: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />

              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
              >
                {t("common.sendRequest")}
              </button>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}
