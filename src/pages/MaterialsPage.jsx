import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Store, MapPin, ShoppingBag } from "lucide-react";
import { MATERIAL_CATEGORIES } from "../data/materials.js";
import { useAtelier } from "../context/AtelierContext.jsx";

export default function MaterialsPage() {
  const { materials, addToCart } = useAtelier();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = materials.filter((m) => {
    const matchCat =
      selectedCategory === "All" || m.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.storeName.toLowerCase().includes(q) ||
      m.storeLocation.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
            Building Materials Marketplace
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2B2623] mt-2">
            Architectural Materials &amp; Supplies
          </h1>
          <p className="text-sm sm:text-base text-[#77736F] mt-3 max-w-2xl">
            Source structural cement, kiln-fired terracotta, travertine slabs,
            and seasoned teak directly from verified building stores.
          </p>
        </div>

        {/* Search & Categories */}
        <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 mb-10 space-y-5">
          <div className="relative flex items-center max-w-xl">
            <Search className="w-4 h-4 text-[#77736F] absolute left-4" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search material, store name, or store location..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm focus:outline-none focus:border-[#B85E40]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {MATERIAL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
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

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((mat) => (
            <article
              key={mat.id}
              className="bg-[#FAF8F3] border border-[#D6C7B0]/80 rounded-2xl overflow-hidden flex flex-col group"
            >
              <Link
                to={`/materials/${mat.id}`}
                className="aspect-[4/3] overflow-hidden block"
              >
                <img
                  src={mat.image}
                  alt={mat.name}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#77736F] mb-1.5">
                    <span className="text-[#B85E40] font-semibold">
                      {mat.category}
                    </span>
                    <span>
                      {mat.stock > 0 ? `${mat.stock} in stock` : "Out of stock"}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl text-[#2B2623]">
                    <Link
                      to={`/materials/${mat.id}`}
                      className="hover:text-[#B85E40] transition"
                    >
                      {mat.name}
                    </Link>
                  </h2>
                  <div className="mt-2 space-y-1 text-xs text-[#77736F]">
                    <p className="flex items-center gap-1.5">
                      <Store className="w-3.5 h-3.5 text-[#33394C]" />
                      {mat.storeName}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#B85E40]" />
                      {mat.storeLocation}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#D6C7B0]/70 flex items-center justify-between gap-3">
                  <div>
                    <strong className="text-base text-[#2B2623]">
                      IDR {new Intl.NumberFormat("id-ID").format(mat.price)}
                    </strong>
                    <span className="text-xs text-[#77736F]"> / {mat.unit}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/materials/${mat.id}`}
                      className="px-3 py-2 rounded-full border border-[#D6C7B0] text-xs font-semibold text-[#33394C] hover:border-[#B85E40] transition"
                    >
                      Compare
                    </Link>
                    <button
                      type="button"
                      disabled={mat.stock === 0}
                      onClick={() => addToCart(mat, 1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs font-semibold hover:bg-[#B85E40] transition cursor-pointer disabled:opacity-40"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
