import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Compass, Check, Layers, Ruler, SunMedium, FileSpreadsheet } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatIDR } from "../data/properties.js";

export default function ArchitectConsultPage() {
  const [searchParams] = useSearchParams();
  const initialPropId = searchParams.get("propertyId") || "";

  const { properties, requestArchitectConsult } = useAtelier();
  const { t, pick } = useLanguage();

  const [selectedPropertyId, setSelectedPropertyId] = useState(initialPropId);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    topic: "Renovation & Layout Review",
    preferredDate: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedProperty = properties.find(
    (p) => String(p.id) === String(selectedPropertyId)
  );

  const focusAreas = [
    {
      icon: Ruler,
      title: pick("Spatial & Layout Review", "Review Tata Ruang & Denah"),
      desc: pick(
        "Optimize room flow, natural sightlines, and expansion potential before committing to purchase or renovation.",
        "Optimalkan alur ruang, bukaan visual, dan potensi perluasan bangunan sebelum membeli atau merenovasi."
      ),
    },
    {
      icon: SunMedium,
      title: pick("Tropical Passive Cooling", "Penghawaan & Pencahayaan Tropis"),
      desc: pick(
        "Assess sun orientation, cross-ventilation, overhang shading, and moisture resilience for Indonesia's climate.",
        "Analisis arah matahari, ventilasi silang, kanopi peneduh, serta ketahanan terhadap kelembapan iklim tropis."
      ),
    },
    {
      icon: Layers,
      title: pick("Structural & MEP Feasibility", "Kelayakan Struktur & MEP"),
      desc: pick(
        "Evaluate existing columns, roof trusses, drainage slopes, and electrical/plumbing upgrade paths.",
        "Evaluasi kondisi struktur kolom, rangka atap, kemiringan drainase, dan jalur pembaruan listrik/pipa."
      ),
    },
    {
      icon: FileSpreadsheet,
      title: pick("Preliminary RAB Estimation", "Estimasi Awal RAB Pembangunan"),
      desc: pick(
        "Receive realistic material and labor budget ranges tailored to your target finishing tier.",
        "Dapatkan rentang anggaran material dan tenaga tukang yang realistis sesuai standar finishing pilihan Anda."
      ),
    },
  ];

  const deliverables = pick(
    [
      "Annotated floor plan & spatial zoning recommendations",
      "Renovation / build-new feasibility scorecard",
      "Preliminary RAB cost range (Structure, MEP, Finishing)",
      "Curated tukang & material vendor matching roadmap",
    ],
    [
      "Sketsa rekomendasi zonasi & tata ruang terbaru",
      "Ringkasan kelayakan struktur dan potensi renovasi",
      "Estimasi awal biaya RAB (Struktur, MEP, & Finishing)",
      "Rekomendasi daftar tukang dan vendor material yang sesuai",
    ]
  );

  const topics = pick(
    [
      "Renovation & Layout Review",
      "New Tropical Villa / House Concept",
      "Pre-Purchase Site Feasibility",
      "Interior & Kitchen Remodeling",
    ],
    [
      "Review Denah & Rencana Renovasi",
      "Konsep Bangun Baru Rumah / Vila Tropis",
      "Survei Kelayakan Properti Sebelum Beli",
      "Perombakan Interior & Kitchen Set",
    ]
  );

  function handleSubmit(e) {
    e.preventDefault();
    requestArchitectConsult({
      propertyId: selectedProperty?.id || null,
      propertyTitle: selectedProperty?.title || t("architect.noProperty"),
      ...form,
    });
    setSubmitted(true);
    setForm({
      name: "",
      phone: "",
      email: "",
      topic: topics[0],
      preferredDate: "",
      notes: "",
    });
  }

  return (
    <main className="paper-texture min-h-screen py-14 px-6 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <Link
          to={selectedProperty ? `/properties/${selectedProperty.id}` : "/properties"}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#77736F] hover:text-[#B85E40]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("properties.backToProperties")}
        </Link>

        {/* Header */}
        <section className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
            <Compass className="w-4 h-4" />
            {t("architect.badge")}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2B2623]">
            {t("architect.title")}
          </h1>
          <p className="text-sm sm:text-base text-[#77736F] leading-relaxed">
            {t("architect.subtitle")}
          </p>
        </section>

        {/* Linked Property Context Banner (if any) */}
        {selectedProperty && (
          <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={selectedProperty.images[0]}
                alt={selectedProperty.title}
                className="w-20 h-16 rounded-xl object-cover shrink-0"
              />
              <div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#B85E40] font-semibold">
                  {t("architect.linkedProperty")}
                </span>
                <h2 className="font-serif text-2xl text-[#2B2623]">
                  {selectedProperty.title}
                </h2>
                <p className="text-xs text-[#77736F]">
                  {selectedProperty.location} · {selectedProperty.buildingArea} m² ·{" "}
                  {formatIDR(selectedProperty.price, selectedProperty.status === "For Rent")}
                </p>
              </div>
            </div>
            <Link
              to={`/properties/${selectedProperty.id}`}
              className="px-4 py-2 rounded-full border border-[#D6C7B0] text-xs font-semibold text-[#33394C] hover:border-[#B85E40] shrink-0"
            >
              {t("common.viewDetails")}
            </Link>
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Guidance */}
          <div className="lg:col-span-7 space-y-8">
            <section className="space-y-4">
              <h2 className="font-serif text-3xl text-[#2B2623]">
                {t("architect.packagesTitle")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {focusAreas.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 space-y-2.5"
                    >
                      <Icon className="w-5 h-5 text-[#B85E40]" />
                      <h3 className="font-serif text-2xl text-[#2B2623]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#77736F] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 space-y-4">
              <h2 className="font-serif text-3xl text-[#2B2623]">
                {t("architect.deliverablesTitle")}
              </h2>
              <div className="space-y-3">
                {deliverables.map((line) => (
                  <div key={line} className="flex items-start gap-2.5 text-sm text-[#2B2623]">
                    <Check className="w-4 h-4 text-[#B85E40] mt-0.5 shrink-0" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Booking Form */}
          <aside className="lg:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 sticky top-28">
            <h2 className="font-serif text-3xl text-[#2B2623] mb-5">
              {t("architect.formTitle")}
            </h2>

            {submitted ? (
              <div className="rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] p-6 text-center space-y-3">
                <p className="font-serif text-2xl text-[#2B2623]">
                  {t("common.submittedTitle")}
                </p>
                <p className="text-xs text-[#77736F]">{t("common.submittedHint")}</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] cursor-pointer"
                >
                  {t("common.sendAnother")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] mb-1.5">
                    {t("architect.chooseProperty")}
                  </label>
                  <select
                    value={selectedPropertyId}
                    onChange={(e) => setSelectedPropertyId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  >
                    <option value="">{t("architect.noProperty")}</option>
                    {properties.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({p.location})
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  required
                  placeholder={t("properties.yourName")}
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="tel"
                    required
                    placeholder={t("services.phonePlaceholder")}
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder={t("properties.yourEmail")}
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] mb-1.5">
                    {t("architect.consultTopic")}
                  </label>
                  <select
                    value={form.topic}
                    onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  >
                    {topics.map((tp) => (
                      <option key={tp} value={tp}>
                        {tp}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] mb-1.5">
                    {t("architect.preferredDate")}
                  </label>
                  <input
                    type="date"
                    required
                    value={form.preferredDate}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, preferredDate: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  />
                </div>

                <textarea
                  rows="4"
                  required
                  placeholder={t("architect.notesPlaceholder")}
                  value={form.notes}
                  onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
                >
                  {t("architect.submitCta")}
                </button>
              </form>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
