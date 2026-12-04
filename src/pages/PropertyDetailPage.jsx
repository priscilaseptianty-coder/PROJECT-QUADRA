import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  Phone,
  Mail,
  Check,
  X,
  Compass,
  Scale,
} from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatIDR } from "../data/properties.js";
import KprCalculator from "../components/KprCalculator.jsx";

export default function PropertyDetailPage() {
  const { id } = useParams();
  const { properties, scheduleVisit } = useAtelier();
  const { t } = useLanguage();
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
          {t("properties.notFound")}
        </h1>
        <Link
          to="/properties"
          className="inline-block px-6 py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em]"
        >
          {t("properties.backToProperties")}
        </Link>
      </main>
    );
  }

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
          <ArrowLeft className="w-4 h-4" /> {t("properties.backToProperties")}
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
                  activeImg === idx
                    ? "border-[#B85E40]"
                    : "border-transparent opacity-75 hover:opacity-100"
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
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-[#B85E40]/15 text-[#B85E40] text-xs uppercase tracking-[0.16em] font-semibold">
                  {property.status === "For Rent"
                    ? t("common.forRent")
                    : t("common.forSale")}
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-[#77736F]">
                  {property.type}
                </span>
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
                  <span className="text-xs text-[#77736F] block">
                    {t("properties.building")}
                  </span>
                  <strong className="flex items-center gap-1.5 text-lg text-[#2B2623] mt-1">
                    <Maximize2 className="w-4 h-4 text-[#B85E40]" />
                    {property.buildingArea} m²
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#77736F] block">
                    {t("properties.landArea")}
                  </span>
                  <strong className="text-lg text-[#2B2623] mt-1 block">
                    {property.landArea} m²
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#77736F] block">
                    {t("properties.bedrooms")}
                  </span>
                  <strong className="flex items-center gap-1.5 text-lg text-[#2B2623] mt-1">
                    <BedDouble className="w-4 h-4 text-[#B85E40]" />
                    {property.bedrooms}
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#77736F] block">
                    {t("properties.bathrooms")}
                  </span>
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
                {t("properties.featuresTitle")}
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

            {/* KPR Mortgage Calculator */}
            <KprCalculator
              key={property.id}
              initialPrice={property.price}
              isRent={property.status === "For Rent"}
            />

            {/* Architect Consult & Legal SHM Brief Entry Points (Separate Pages) */}
            <section className="space-y-4">
              <h2 className="font-serif text-3xl text-[#2B2623]">
                {t("kpr.advisoryTitle")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Link
                  to={`/architect-consult?propertyId=${property.id}`}
                  className="group bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 flex flex-col justify-between gap-5 hover:border-[#B85E40] transition"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-[#33394C] text-[#F3F0E7] flex items-center justify-center group-hover:bg-[#B85E40] transition">
                      <Compass className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#2B2623]">
                      {t("kpr.architectTitle")}
                    </h3>
                    <p className="text-sm text-[#77736F] leading-relaxed">
                      {t("kpr.architectDesc")}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#B85E40]">
                    {t("kpr.architectCta")}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>

                <Link
                  to={`/legal-shm-brief?propertyId=${property.id}`}
                  className="group bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 flex flex-col justify-between gap-5 hover:border-[#B85E40] transition"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-[#33394C] text-[#F3F0E7] flex items-center justify-center group-hover:bg-[#B85E40] transition">
                      <Scale className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-2xl text-[#2B2623]">
                      {t("kpr.legalTitle")}
                    </h3>
                    <p className="text-sm text-[#77736F] leading-relaxed">
                      {t("kpr.legalDesc")}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#B85E40]">
                    {t("kpr.legalCta")}
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            </section>

            {/* Location & Map Preview */}
            <div className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8">
              <h2 className="font-serif text-3xl text-[#2B2623] mb-3">
                {t("properties.locationTitle")}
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
                  {t("properties.locationNote")}
                </p>
              </div>
            </div>
          </div>

          {/* Agent & Schedule Visit Card */}
          <aside className="lg:col-span-4 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 sticky top-28 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] text-[#77736F]">
                {t("properties.offeringPrice")}
              </span>
              <p className="font-serif text-3xl font-semibold text-[#2B2623] mt-1">
                {formatIDR(property.price, property.status === "For Rent")}
              </p>
            </div>

            <div className="pt-5 border-t border-[#D6C7B0] space-y-2">
              <span className="text-xs uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                {t("properties.listingAdvisor")}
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
              {t("properties.scheduleVisit")}
            </button>

            <div className="pt-4 border-t border-[#D6C7B0] grid grid-cols-2 gap-2.5">
              <Link
                to={`/architect-consult?propertyId=${property.id}`}
                className="text-center py-2.5 px-3 rounded-full border border-[#D6C7B0] text-[11px] uppercase tracking-[0.12em] font-semibold text-[#33394C] hover:border-[#B85E40] hover:text-[#B85E40] transition"
              >
                {t("kpr.architectTitle")}
              </Link>
              <Link
                to={`/legal-shm-brief?propertyId=${property.id}`}
                className="text-center py-2.5 px-3 rounded-full border border-[#D6C7B0] text-[11px] uppercase tracking-[0.12em] font-semibold text-[#33394C] hover:border-[#B85E40] hover:text-[#B85E40] transition"
              >
                {t("kpr.legalTitle")}
              </Link>
            </div>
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
              {t("properties.modalTitle")}
            </h2>
            <p className="text-xs text-[#77736F] mb-6">{property.title}</p>

            <form onSubmit={handleVisitSubmit} className="space-y-4">
              <input
                type="text"
                required
                placeholder={t("properties.yourName")}
                value={visitForm.name}
                onChange={(e) =>
                  setVisitForm((p) => ({ ...p, name: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#FAF8F3] border border-[#D6C7B0] text-sm"
              />
              <input
                type="email"
                required
                placeholder={t("properties.yourEmail")}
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
                {t("properties.confirmVisit")}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
