import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Store, MapPin, ShoppingBag, Check } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";

export default function MaterialDetailPage() {
  const { id } = useParams();
  const { materials, addToCart } = useAtelier();
  const material = materials.find((m) => String(m.id) === String(id));
  const [qty, setQty] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setQty(1);
  }, [id]);

  if (!material) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#2B2623] mb-4">
          Material Not Found
        </h1>
        <Link
          to="/materials"
          className="inline-block px-6 py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em]"
        >
          Back to Materials
        </Link>
      </main>
    );
  }

  return (
    <main className="paper-texture py-14 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/materials"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#77736F] hover:text-[#B85E40] mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Materials
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="rounded-2xl overflow-hidden aspect-square bg-[#FAF8F3] border border-[#D6C7B0]">
            <img
              src={material.image}
              alt={material.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] text-[#B85E40] font-semibold">
                {material.category}
              </span>
              <h1 className="font-serif text-4xl text-[#2B2623] mt-1">
                {material.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#77736F] mt-3">
                <span className="inline-flex items-center gap-1.5">
                  <Store className="w-4 h-4 text-[#33394C]" />
                  {material.storeName}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#B85E40]" />
                  {material.storeLocation}
                </span>
              </div>
            </div>

            <div className="text-2xl font-serif font-semibold text-[#2B2623]">
              IDR {new Intl.NumberFormat("id-ID").format(material.price)}{" "}
              <span className="text-sm font-sans font-normal text-[#77736F]">
                / {material.unit}
              </span>
            </div>

            <p className="text-sm text-[#77736F] leading-relaxed">
              {material.description}
            </p>

            <div className="space-y-2 pt-2 border-t border-[#D6C7B0]">
              {material.specs.map((spec) => (
                <p
                  key={spec}
                  className="flex items-center gap-2 text-xs text-[#2B2623]"
                >
                  <Check className="w-4 h-4 text-[#B85E40]" />
                  {spec}
                </p>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-2">
              <div className="inline-flex items-center gap-4 px-4 py-2.5 rounded-full bg-[#F3F0E7] border border-[#D6C7B0]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="font-bold text-[#33394C] cursor-pointer"
                >
                  −
                </button>
                <span className="text-sm font-semibold min-w-[24px] text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="font-bold text-[#33394C] cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(material, qty)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart
              </button>
            </div>

            {/* Price Comparison across stores */}
            {material.altOffers && material.altOffers.length > 0 && (
              <div className="pt-6 border-t border-[#D6C7B0]">
                <h2 className="font-serif text-xl text-[#2B2623] mb-3">
                  Store Price Comparison
                </h2>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs p-3 rounded-xl bg-[#F3F0E7] border border-[#B85E40]/40">
                    <span>
                      <strong>{material.storeName}</strong> ·{" "}
                      {material.storeLocation}
                    </span>
                    <strong className="text-[#B85E40]">
                      IDR {new Intl.NumberFormat("id-ID").format(material.price)}
                    </strong>
                  </div>
                  {material.altOffers.map((offer) => (
                    <div
                      key={offer.store}
                      className="flex items-center justify-between text-xs p-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]"
                    >
                      <span>
                        {offer.store} · {offer.location}
                      </span>
                      <strong>
                        IDR {new Intl.NumberFormat("id-ID").format(offer.price)}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
