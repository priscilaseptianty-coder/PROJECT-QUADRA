import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  Phone,
  Mail,
  Check,
  X,
} from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { formatIDR } from "../data/properties.js";

export default function PropertyDetailPage() {
  const { id } = useParams();
  const { properties, wishlist, toggleWishlist, scheduleVisit } = useAtelier();
  const property = properties.find((p) => String(p.id) === String(id));

  const [activeImg, setActiveImg] = useState(0);
  const [visitOpen, setVisitOpen] = useState(false);
  const [visitForm, setVisitForm] = useState({ name: "", email: "", date: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveImg(0);
  }, [id]);

  if (!property) {
    return (
      <main className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#2B2623] mb-4">
          Property Not Found
        </h1>
        <Link
          to="/properties"
          className="inline-block px-6 py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em]"
        >
          Back to Properties
        </Link>
      </main>
    );
  }

  const saved = wishlist.includes(property.id);

  function handleVisitSubmit(e) {
    e.preventDefault();
    scheduleVisit({
      propertyId: property.id,
      propertyTitle: property.title,
      ...visitForm,
    });
    setVisitOpen(false);
    setVisitForm({ name: "", email: "", date: "" });
  }

  return (
    <main className="paper-texture py-14 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#77736F] hover:text-[#B85E40] mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Properties
        </Link>

        {/* Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-9 rounded-2xl overflow-hidden aspect-[16/10] bg-[#D6C7B0]/30">
            <img
              src={property.images[activeImg] || property.images[0]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-3 flex lg:flex-col gap-4 overflow-x-auto">
            {property.images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImg(idx)}
                className={`rounded-xl overflow-hidden aspect-[4/3] shrink-0 w-32 lg:w-full border-2 transition cursor-pointer ${
                  activeImg === idx ? "border-[#B85E40]" : "border-transparent opacity-75 hover:opacity-100"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Details & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#B85E40]/15 text-[#B85E40] text-xs uppercase tracking-[0.16em] font-semibold">
                    {property.status}
                  </span>
                  <span className="text-xs uppercase tracking-[0.16em] text-[#77736F]">
                    {property.type}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleWishlist(property.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold transition cursor-pointer ${
                    saved
                      ? "bg-[#B85E40] border-[#B85E40] text-[#F3F0E7]"
                      : "border-[#D6C7B0] text-[#33394C] hover:border-[#B85E40]"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
                  {saved ? "Saved in Wishlist" : "Save to Wishlist"}
                </button>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mb-2">
                {property.title}
              </h1>
              <p className="flex items-center gap-2 text-sm text-[#77736F] mb-6">
                <MapPin className="w-4 h-4 text-[#B85E40]" />
                {property.location}
              </p>

              <p className="text-base text-[#2B2623]/90 leading-relaxed">
                {property.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-[#D6C7B0]">
                <div>
                  <span className="text-xs text-[#77736F] block">Building</span>
                  <strong className="flex items-center gap-1.5 text-lg text-[#2B2623] mt-1">
                    <Maximize2 className="w-4 h-4 text-[#B85E40]" />
                    {property.buildingArea} m²
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#77736F] block">Land Area</span>
                  <strong className="text-lg text-[#2B2623] mt-1 block">
                    {property.landArea} m²
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#77736F] block">Bedrooms</span>
                  <strong className="flex items-center gap-1.5 text-lg text-[#2B2623] mt-1">
                    <BedDouble className="w-4 h-4 text-[#B85E40]" />
                    {property.bedrooms}
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#77736F] block">Bathrooms</span>
                  <strong className="flex items-center gap-1.5 text-lg text-[#2B2623] mt-1">
                    <Bath className="w-4 h-4 text-[#B85E40]" />
                    {property.bathrooms}
                  </strong>
                </div>
              </div>
            </div>

            {/* Facilities */}
            <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8">
              <h2 className="font-serif text-3xl text-[#2B2623] mb-5">
                Architectural Features &amp; Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {property.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2.5 text-sm text-[#2B2623]"
                  >
                    <Check className="w-4 h-4 text-[#B85E40] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Map Preview */}
            <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8">
              <h2 className="font-serif text-3xl text-[#2B2623] mb-3">
                Location &amp; Coordinates
              </h2>
              <p className="text-sm text-[#77736F] mb-5">
                {property.location} · GPS: {property.coordinates}
              </p>
              <div className="rounded-xl bg-[#D6C7B0]/35 border border-[#D6C7B0] h-56 flex flex-col items-center justify-center text-center p-6">
                <MapPin className="w-8 h-8 text-[#B85E40] mb-2" />
                <p className="font-serif text-xl text-[#2B2623]">
                  {property.location}
                </p>
                <p className="text-xs text-[#77736F] mt-1">
                  Exact site pin shared upon private viewing confirmation.
                </p>
              </div>
            </div>
          </div>

          {/* Agent & Schedule Visit Card */}
          <aside className="lg:col-span-4 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 sticky top-28 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] text-[#77736F]">
                Offering Price
              </span>
              <p className="font-serif text-3xl font-semibold text-[#2B2623] mt-1">
                {formatIDR(property.price, property.status === "For Rent")}
              </p>
            </div>

            <div className="pt-5 border-t border-[#D6C7B0] space-y-2">
              <span className="text-xs uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                Listing Advisor
              </span>
              <h3 className="font-serif text-2xl text-[#2B2623]">
                {property.agent.name}
              </h3>
              <p className="text-xs text-[#77736F]">{property.agent.role}</p>
              <div className="pt-2 space-y-1.5 text-xs text-[#33394C]">
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#B85E40]" />
                  {property.agent.phone}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#B85E40]" />
                  {property.agent.email}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setVisitOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Schedule a Visit
            </button>
          </aside>
        </div>
      </div>

      {/* Schedule Visit Modal */}
      {visitOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2B2623]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setVisitOpen(false)}
        >
          <div
            className="bg-[#F3F0E7] border border-[#D6C7B0] rounded-2xl max-w-md w-full p-7 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVisitOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full border border-[#D6C7B0] text-[#33394C] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h2 className="font-serif text-3xl text-[#2B2623] mb-1">
              Schedule a Private Visit
            </h2>
            <p className="text-xs text-[#77736F] mb-6">{property.title}</p>

            <form onSubmit={handleVisitSubmit} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={visitForm.name}
                onChange={(e) =>
                  setVisitForm((p) => ({ ...p, name: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#D6C7B0] text-sm"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={visitForm.email}
                onChange={(e) =>
                  setVisitForm((p) => ({ ...p, email: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#D6C7B0] text-sm"
              />
              <input
                type="date"
                required
                value={visitForm.date}
                onChange={(e) =>
                  setVisitForm((p) => ({ ...p, date: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#D6C7B0] text-sm"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
              >
                Confirm Visit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
