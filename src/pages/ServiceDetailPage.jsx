import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Star,
  Briefcase,
  Check,
  Clock,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SERVICE_CATEGORY_LABELS } from "../data/services.js";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function ServiceDetailPage() {
  const { id } = useParams();
  const { professionals, requestQuote } = useAtelier();
  const { t, pick } = useLanguage();

  const pro = professionals.find((p) => String(p.id) === String(id));

  const [form, setForm] = useState({ name: "", phone: "", scope: "" });
  const [submittedForId, setSubmittedForId] = useState(null);
  const submitted = submittedForId === id;

  if (!pro) {
    return (
      <main className="paper-texture min-h-[70vh] max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#2B2623] mb-4">
          {t("services.notFound")}
        </h1>
        <Link
          to="/services"
          className="inline-block px-6 py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em]"
        >
          {t("services.backToServices")}
        </Link>
      </main>
    );
  }

  const catLabel = pick(
    SERVICE_CATEGORY_LABELS[pro.category] || { en: pro.category, id: pro.category }
  );
  const specialties = pick(pro.specialties) || [];
  const whatsappUrl = `https://wa.me/${(pro.phone || "6282145679888").replace(/[^0-9]/g, "")}`;

  function handleSubmit(e) {
    e.preventDefault();
    requestQuote({
      professionalId: pro.id,
      professionalName: pro.name,
      category: pro.category,
      name: form.name,
      phone: form.phone,
      scope: form.scope,
    });
    setSubmittedForId(id);
    setForm({ name: "", phone: "", scope: "" });
  }

  return (
    <main className="paper-texture min-h-screen py-14 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#77736F] hover:text-[#B85E40]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("services.backToServices")}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Main Profile */}
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <img
                  src={pro.avatar}
                  alt={pro.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border border-[#D6C7B0] shrink-0"
                />
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full bg-[#B85E40]/15 text-[#B85E40] text-xs uppercase tracking-[0.16em] font-semibold">
                      {catLabel}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#33394C]/10 text-[#33394C] text-xs font-semibold">
                      {pick(pro.availability)}
                    </span>
                  </div>
                  <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2623]">
                    {pro.name}
                  </h1>
                  <p className="flex items-center gap-2 text-sm text-[#77736F]">
                    <MapPin className="w-4 h-4 text-[#B85E40]" />
                    {pro.location}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-[#D6C7B0]">
                <div>
                  <span className="text-xs text-[#77736F] block">{t("common.rating")}</span>
                  <strong className="flex items-center gap-1.5 text-lg text-[#2B2623] mt-1">
                    <Star className="w-4 h-4 text-[#B85E40] fill-[#B85E40]" />
                    {pro.rating} ({pro.reviews})
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#77736F] block">{t("common.experience")}</span>
                  <strong className="flex items-center gap-1.5 text-lg text-[#2B2623] mt-1">
                    <Briefcase className="w-4 h-4 text-[#B85E40]" />
                    {pro.experience}
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#77736F] block">{t("services.completedProjects")}</span>
                  <strong className="text-lg text-[#2B2623] mt-1 block">
                    {pro.completedProjects || 30}+
                  </strong>
                </div>
                <div>
                  <span className="text-xs text-[#77736F] block">{t("services.serviceArea")}</span>
                  <strong className="text-sm text-[#2B2623] mt-1 block">
                    {pro.location}
                  </strong>
                </div>
              </div>
            </section>

            {/* Bio & Specialties */}
            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 space-y-6">
              <div>
                <h2 className="font-serif text-3xl text-[#2B2623] mb-3">
                  {t("services.aboutArtisan")}
                </h2>
                <p className="text-base text-[#2B2623]/90 leading-relaxed">
                  {pick(pro.bio)}
                </p>
              </div>

              <div className="pt-6 border-t border-[#D6C7B0]">
                <h3 className="font-serif text-2xl text-[#2B2623] mb-4">
                  {t("services.specialties")}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {specialties.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-[#2B2623]">
                      <Check className="w-4 h-4 text-[#B85E40] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Portfolio */}
            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8">
              <h2 className="font-serif text-3xl text-[#2B2623] mb-5">
                {t("services.portfolio")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(pro.portfolio || []).map((proj) => (
                  <div
                    key={proj}
                    className="rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] p-5 space-y-2"
                  >
                    <ShieldCheck className="w-5 h-5 text-[#B85E40]" />
                    <h3 className="font-serif text-xl text-[#2B2623]">{proj}</h3>
                    <p className="text-xs text-[#77736F]">{catLabel}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Booking Sidebar */}
          <aside className="lg:col-span-4 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 sticky top-28 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.18em] text-[#77736F]">
                {t("services.estimatedRate")}
              </span>
              <p className="font-serif text-3xl font-semibold text-[#2B2623] mt-1">
                {pro.estimatedRate}
              </p>
              <div className="mt-3 space-y-1.5 text-xs text-[#77736F]">
                <p className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#B85E40]" />
                  {pick(pro.responseTime)}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#B85E40]" />
                  {pro.phone}
                </p>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full border border-[#33394C] text-[#33394C] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#33394C] hover:text-[#F3F0E7] transition"
            >
              {t("common.whatsapp")} · {pro.name}
            </a>

            <div className="pt-5 border-t border-[#D6C7B0]">
              <h2 className="font-serif text-2xl text-[#2B2623] mb-1">
                {t("services.bookTitle")}
              </h2>
              <p className="text-xs text-[#77736F] mb-4">
                {t("services.bookSubtitle")}
              </p>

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
                <form onSubmit={handleSubmit} className="space-y-3">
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
                  <textarea
                    rows="3"
                    required
                    placeholder={t("services.scopePlaceholder")}
                    value={form.scope}
                    onChange={(e) => setForm((p) => ({ ...p, scope: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
                  >
                    {t("common.sendRequest")}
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
