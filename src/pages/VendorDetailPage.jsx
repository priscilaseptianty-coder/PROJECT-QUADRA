import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Star,
  Clock,
  ShieldCheck,
  Package,
  Award,
  Phone,
  Mail,
  Building2,
  Check,
} from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function VendorDetailPage() {
  const { id } = useParams();
  const { vendors, requestVendorInquiry } = useAtelier();
  const { t, pick } = useLanguage();

  const vendor = vendors.find((v) => String(v.id) === String(id));

  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "" });
  const [submittedForId, setSubmittedForId] = useState(null);
  const submitted = submittedForId === id;

  if (!vendor) {
    return (
      <main className="paper-texture min-h-[70vh] max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#2B2623] mb-4">
          {t("vendors.notFound")}
        </h1>
        <Link
          to="/vendors"
          className="inline-block px-6 py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em]"
        >
          {t("vendors.backToVendors")}
        </Link>
      </main>
    );
  }

  const highlights = pick(vendor.highlights) || [];
  const whatsappClean = (vendor.contact?.whatsapp || "6282145679888").replace(/[^0-9]/g, "");

  function handleInquirySubmit(e) {
    e.preventDefault();
    requestVendorInquiry({
      vendorId: vendor.id,
      vendorName: vendor.name,
      category: pick(vendor.categoryLabel),
      ...form,
    });
    setSubmittedForId(id);
    setForm({ name: "", phone: "", email: "", notes: "" });
  }

  return (
    <main className="paper-texture min-h-screen py-14 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <Link
          to="/vendors"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#77736F] hover:text-[#B85E40]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("vendors.backToVendors")}
        </Link>

        {/* Hero Banner */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl overflow-hidden">
          <div className="lg:col-span-5 aspect-[16/11] lg:aspect-auto">
            <img
              src={vendor.image}
              alt={vendor.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-[#B85E40]/15 text-[#B85E40] text-xs uppercase tracking-[0.16em] font-semibold">
                  {pick(vendor.categoryLabel)}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#2B2623] font-semibold">
                  <Star className="w-3.5 h-3.5 text-[#B85E40] fill-[#B85E40]" />
                  {vendor.rating} ({vendor.reviews} {t("common.reviews")})
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2623]">
                {vendor.name}
              </h1>
              <p className="text-base text-[#77736F]">{pick(vendor.tagline)}</p>
              <p className="flex items-center gap-2 text-sm text-[#33394C] pt-1">
                <MapPin className="w-4 h-4 text-[#B85E40]" />
                {vendor.location} · {t("vendors.established")} {vendor.established}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#D6C7B0] text-xs">
              <div>
                <span className="text-[#77736F] block">{t("vendors.minOrder")}</span>
                <strong className="text-sm text-[#2B2623] mt-1 block">
                  {pick(vendor.minOrder)}
                </strong>
              </div>
              <div>
                <span className="text-[#77736F] block">{t("vendors.leadTime")}</span>
                <strong className="inline-flex items-center gap-1 text-sm text-[#2B2623] mt-1">
                  <Clock className="w-3.5 h-3.5 text-[#B85E40]" />
                  {pick(vendor.leadTime)}
                </strong>
              </div>
              <div>
                <span className="text-[#77736F] block">{t("vendors.serviceAreas")}</span>
                <strong className="text-sm text-[#2B2623] mt-1 block">
                  {pick(vendor.serviceAreas)}
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content + Inquiry Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-8">
            {/* Company Profile & Highlights */}
            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 space-y-6">
              <div>
                <h2 className="font-serif text-3xl text-[#2B2623] mb-3">
                  {t("vendors.companyProfile")}
                </h2>
                <p className="text-base text-[#2B2623]/90 leading-relaxed">
                  {pick(vendor.description)}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#D6C7B0]">
                <div className="rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]/80 p-5 space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#B85E40] font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    {t("vendors.warranty")}
                  </span>
                  <p className="text-sm text-[#2B2623]">{pick(vendor.warranty)}</p>
                </div>

                <div className="rounded-xl bg-[#F3F0E7] border border-[#D6C7B0]/80 p-5 space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#B85E40] font-semibold">
                    <Award className="w-4 h-4" />
                    {t("vendors.certifications")}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(vendor.certifications || []).map((cert) => (
                      <span
                        key={cert}
                        className="px-2.5 py-0.5 rounded-full bg-[#FAF8F3] border border-[#D6C7B0] text-[11px] text-[#33394C]"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#2B2623]">
                    <Check className="w-4 h-4 text-[#B85E40] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Full Product & Material Catalog */}
            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8">
              <h2 className="font-serif text-3xl text-[#2B2623] mb-6">
                {t("vendors.catalogTitle")}
              </h2>
              <div className="space-y-4">
                {(vendor.catalog || []).map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <h3 className="font-serif text-2xl text-[#2B2623] flex items-center gap-2">
                        <Package className="w-4 h-4 text-[#B85E40] shrink-0" />
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#77736F]">
                        <strong className="text-[#33394C]">{t("vendors.specs")}:</strong>{" "}
                        {item.spec}
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <span className="text-[11px] uppercase tracking-[0.14em] text-[#77736F] block">
                        {t("vendors.priceRange")}
                      </span>
                      <strong className="font-serif text-lg text-[#B85E40]">
                        {item.priceRange}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Reference Projects */}
            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8">
              <h2 className="font-serif text-3xl text-[#2B2623] mb-4">
                {t("vendors.referenceProjects")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(vendor.referenceProjects || []).map((proj) => (
                  <div
                    key={proj}
                    className="rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] p-4 space-y-1"
                  >
                    <Building2 className="w-4 h-4 text-[#B85E40]" />
                    <p className="font-serif text-xl text-[#2B2623]">{proj}</p>
                    <span className="text-xs text-[#77736F]">{pick(vendor.categoryLabel)}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Contact & Inquiry Sidebar */}
          <aside className="lg:col-span-4 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 sticky top-28 space-y-6">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.18em] text-[#B85E40] font-semibold">
                {t("vendors.directContact")}
              </span>
              <div className="space-y-2 text-xs text-[#33394C]">
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#B85E40] mt-0.5 shrink-0" />
                  <span>
                    <strong className="block text-[#2B2623]">{t("vendors.showroom")}:</strong>
                    {vendor.contact?.showroom}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#B85E40] shrink-0" />
                  {vendor.contact?.phone}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#B85E40] shrink-0" />
                  {vendor.contact?.email}
                </p>
              </div>
              <a
                href={`https://wa.me/${whatsappClean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-[#33394C] text-[#33394C] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#33394C] hover:text-[#F3F0E7] transition"
              >
                {t("common.whatsapp")} · {vendor.contact?.whatsapp}
              </a>
            </div>

            <div className="pt-5 border-t border-[#D6C7B0]">
              <h2 className="font-serif text-2xl text-[#2B2623] mb-1">
                {t("vendors.inquiryTitle")}
              </h2>
              <p className="text-xs text-[#77736F] mb-4">{t("vendors.inquirySub")}</p>

              {submitted ? (
                <div className="rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] p-5 text-center space-y-3">
                  <p className="font-serif text-xl text-[#2B2623]">
                    {t("common.submittedTitle")}
                  </p>
                  <p className="text-xs text-[#77736F]">{t("common.submittedHint")}</p>
                  <button
                    type="button"
                    onClick={() => setSubmittedForId(null)}
                    className="px-5 py-2 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] cursor-pointer"
                  >
                    {t("common.sendAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder={t("properties.yourName")}
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <input
                    type="tel"
                    required
                    placeholder={t("services.phonePlaceholder")}
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder={t("properties.yourEmail")}
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <textarea
                    rows="3"
                    required
                    placeholder={t("vendors.projectNotes")}
                    value={form.notes}
                    onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
                  >
                    {t("vendors.sendInquiry")}
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
