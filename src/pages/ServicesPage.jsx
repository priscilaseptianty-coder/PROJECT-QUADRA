import { useState } from "react";
import { Search, Star, MapPin, Briefcase, X } from "lucide-react";
import { SERVICE_CATEGORIES } from "../data/services.js";
import { useAtelier } from "../context/AtelierContext.jsx";

export default function ServicesPage() {
  const { professionals, requestQuote } = useAtelier();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [locationQuery, setLocationQuery] = useState("");
  const [activePro, setActivePro] = useState(null);
  const [quoteForm, setQuoteForm] = useState({
    name: "",
    phone: "",
    scope: "",
  });

  const filtered = professionals.filter((pro) => {
    const matchCat =
      selectedCategory === "All" || pro.category === selectedCategory;
    const q = locationQuery.trim().toLowerCase();
    const matchLoc =
      !q ||
      pro.location.toLowerCase().includes(q) ||
      pro.name.toLowerCase().includes(q) ||
      pro.category.toLowerCase().includes(q);
    return matchCat && matchLoc;
  });

  function handleQuoteSubmit(e) {
    e.preventDefault();
    requestQuote({
      professionalName: activePro.name,
      category: activePro.category,
      ...quoteForm,
    });
    setActivePro(null);
    setQuoteForm({ name: "", phone: "", scope: "" });
  }

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
            Construction Services
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2B2623] mt-2">
            Trusted Builders &amp; Artisans
          </h1>
          <p className="text-sm sm:text-base text-[#77736F] mt-3 max-w-2xl">
            Connect directly with verified general contractors, architects,
            interior designers, and skilled tradespeople across Indonesia.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 mb-10 space-y-5">
          <div className="relative flex items-center max-w-xl">
            <Search className="w-4 h-4 text-[#77736F] absolute left-4" />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Search by location (Bali, Jakarta, Bandung) or trade..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm focus:outline-none focus:border-[#B85E40]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#33394C] text-[#F3F0E7]"
                    : "bg-[#F3F0E7] border border-[#D6C7B0] text-[#77736F] hover:border-[#B85E40]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Professionals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((pro) => (
            <article
              key={pro.id}
              className="bg-[#FAF8F3] border border-[#D6C7B0]/80 rounded-2xl p-7 flex flex-col justify-between gap-6"
            >
              <div className="flex items-start gap-5">
                <img
                  src={pro.avatar}
                  alt={pro.name}
                  className="w-20 h-20 rounded-2xl object-cover border border-[#D6C7B0] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                      {pro.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B2623]">
                      <Star className="w-3.5 h-3.5 text-[#B85E40] fill-[#B85E40]" />
                      {pro.rating} ({pro.reviews})
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl text-[#2B2623] mt-1">
                    {pro.name}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#77736F] mt-1.5">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#B85E40]" />
                      {pro.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5 text-[#33394C]" />
                      {pro.experience}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#77736F] leading-relaxed">{pro.bio}</p>

              <div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#77736F] block mb-2">
                  Selected Portfolio
                </span>
                <div className="flex flex-wrap gap-2">
                  {pro.portfolio.map((work) => (
                    <span
                      key={work}
                      className="px-3 py-1 rounded-full bg-[#F3F0E7] border border-[#D6C7B0] text-xs text-[#2B2623]"
                    >
                      {work}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#D6C7B0]/70">
                <div>
                  <span className="text-[11px] text-[#77736F] block">
                    Estimated Rate
                  </span>
                  <strong className="text-sm text-[#2B2623]">
                    {pro.estimatedRate}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePro(pro)}
                  className="px-5 py-2.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
                >
                  Request a Quote
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Request Quote Modal */}
      {activePro && (
        <div
          className="fixed inset-0 z-50 bg-[#2B2623]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActivePro(null)}
        >
          <div
            className="bg-[#F3F0E7] border border-[#D6C7B0] rounded-2xl max-w-md w-full p-7 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePro(null)}
              className="absolute top-4 right-4 p-2 rounded-full border border-[#D6C7B0] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="text-xs uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
              {activePro.category}
            </span>
            <h2 className="font-serif text-3xl text-[#2B2623] mt-1 mb-5">
              Request Quote · {activePro.name}
            </h2>

            <form onSubmit={handleQuoteSubmit} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={quoteForm.name}
                onChange={(e) =>
                  setQuoteForm((p) => ({ ...p, name: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#D6C7B0] text-sm"
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp / Phone Number"
                value={quoteForm.phone}
                onChange={(e) =>
                  setQuoteForm((p) => ({ ...p, phone: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#D6C7B0] text-sm"
              />
              <textarea
                rows="3"
                required
                placeholder="Describe your project location, size, and timeline..."
                value={quoteForm.scope}
                onChange={(e) =>
                  setQuoteForm((p) => ({ ...p, scope: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#D6C7B0] text-sm"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
              >
                Send Quotation Request
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
