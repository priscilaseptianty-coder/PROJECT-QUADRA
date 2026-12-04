import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Scale, ShieldCheck, FileCheck2, Landmark, Check } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import { formatIDR } from "../data/properties.js";

export default function LegalShmBriefPage() {
  const [searchParams] = useSearchParams();
  const initialPropId = searchParams.get("propertyId") || "";

  const { properties, requestLegalBrief } = useAtelier();
  const { t, pick } = useLanguage();

  const [selectedPropertyId, setSelectedPropertyId] = useState(initialPropId);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    docType: "SHM Verification & AJB Transfer",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const selectedProperty = properties.find(
    (p) => String(p.id) === String(selectedPropertyId)
  );

  const legalPillars = [
    {
      icon: ShieldCheck,
      title: pick("SHM & HGB Title Verification", "Verifikasi Sertifikat SHM & HGB"),
      desc: pick(
        "Confirm certificate authenticity at BPN, check ownership lineage, mortgage/hak tanggungan status, and dispute clearance.",
        "Pengecekan keabsahan sertifikat di BPN, riwayat kepemilikan, status hak tanggungan/agunan, serta bebas sengketa."
      ),
    },
    {
      icon: FileCheck2,
      title: pick("PBG / IMB & Zoning Compliance", "Izin PBG / IMB & Kesesuaian Tata Ruang"),
      desc: pick(
        "Verify building permits (PBG/IMB), setback lines (GSB), KDB/KLB ratios, and residential/commercial zoning.",
        "Pemeriksaan izin mendirikan bangunan (PBG/IMB), garis sempadan bangunan (GSB), KDB/KLB, serta zonasi lahan."
      ),
    },
    {
      icon: Landmark,
      title: pick("PPJB, AJB & Balik Nama Flow", "Alur PPJB, AJB & Balik Nama"),
      desc: pick(
        "Structured milestone guidance with a licensed PPAT/Notary from booking fee and PPJB through final AJB deed signing.",
        "Panduan tahapan aman bersama Notaris/PPAT resmi mulai dari tanda jadi, PPJB, hingga penandatanganan AJB dan balik nama."
      ),
    },
  ];

  const docChecklist = pick(
    [
      "Original SHM / SHGB certificate + latest BPN plotting check",
      "PBG / IMB building permit & approved architectural blueprint",
      "Last 5 years of PBB land & building tax receipts (SPPT + STTS)",
      "Seller KTP, KK, NPWP, and spousal consent (or corporate deed)",
      "Zero-dispute & boundary confirmation from local RT/RW/Kelurahan",
    ],
    [
      "Sertifikat asli SHM / SHGB + hasil pengecekan plotting BPN terbaru",
      "Dokumen PBG / IMB beserta gambar denah izin yang disetujui",
      "Bukti lunas PBB (SPPT & STTS) 5 tahun terakhir tanpa tunggakan",
      "KTP, KK, NPWP penjual serta persetujuan pasangan / akta perusahaan",
      "Keterangan batas tanah & bebas sengketa dari lingkungan setempat",
    ]
  );

  const costGuide = [
    {
      label: pick("BPHTB (Buyer Acquisition Tax)", "BPHTB (Bea Perolehan Pembeli)"),
      rate: "5% × (NPOP − NPOPTKP)",
    },
    {
      label: pick("PPh Final (Seller Income Tax)", "PPh Final (Pajak Penjual)"),
      rate: "2.5% × Harga Transaksi",
    },
    {
      label: pick("AJB & Balik Nama (PPAT / Notary)", "Biaya AJB & Balik Nama Notaris/PPAT"),
      rate: pick("~0.5% – 1.0% (negotiable)", "~0,5% – 1,0% (kesepakatan)"),
    },
    {
      label: pick("BPN Certificate Check & Registration", "Pengecekan & Pendaftaran BPN"),
      rate: pick("PNBP Official Fee", "Tarif Resmi PNBP BPN"),
    },
  ];

  const docTypes = pick(
    [
      "SHM Verification & AJB Transfer",
      "HGB to SHM Upgrade Guidance",
      "PBG / IMB & Zoning Check",
      "PPJB / KPR Legal Review",
    ],
    [
      "Verifikasi SHM & Proses AJB",
      "Peningkatan Hak HGB ke SHM",
      "Pemeriksaan PBG / IMB & Zonasi",
      "Review Kontrak PPJB / Legal KPR",
    ]
  );

  function handleSubmit(e) {
    e.preventDefault();
    requestLegalBrief({
      propertyId: selectedProperty?.id || null,
      propertyTitle: selectedProperty?.title || t("legal.noProperty"),
      ...form,
    });
    setSubmitted(true);
    setForm({
      name: "",
      phone: "",
      email: "",
      docType: docTypes[0],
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
            <Scale className="w-4 h-4" />
            {t("legal.badge")}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2B2623]">
            {t("legal.title")}
          </h1>
          <p className="text-sm sm:text-base text-[#77736F] leading-relaxed">
            {t("legal.subtitle")}
          </p>
        </section>

        {/* Linked Property Context Banner */}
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
                  {t("legal.linkedProperty")}
                </span>
                <h2 className="font-serif text-2xl text-[#2B2623]">
                  {selectedProperty.title}
                </h2>
                <p className="text-xs text-[#77736F]">
                  {selectedProperty.location} ·{" "}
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
          {/* Left Legal Brief Content */}
          <div className="lg:col-span-7 space-y-8">
            <section className="space-y-4">
              <h2 className="font-serif text-3xl text-[#2B2623]">
                {t("legal.guideTitle")}
              </h2>
              <div className="space-y-4">
                {legalPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-6 flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#33394C] text-[#F3F0E7] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl text-[#2B2623]">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-[#77736F] leading-relaxed mt-1">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 space-y-4">
              <h2 className="font-serif text-3xl text-[#2B2623]">
                {t("legal.checklistTitle")}
              </h2>
              <div className="space-y-3">
                {docChecklist.map((doc) => (
                  <div key={doc} className="flex items-start gap-2.5 text-sm text-[#2B2623]">
                    <Check className="w-4 h-4 text-[#B85E40] mt-0.5 shrink-0" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 space-y-4">
              <h2 className="font-serif text-3xl text-[#2B2623]">
                {t("legal.costTitle")}
              </h2>
              <div className="divide-y divide-[#D6C7B0]/70">
                {costGuide.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
                  >
                    <span className="text-[#2B2623] font-medium">{row.label}</span>
                    <span className="font-semibold text-[#B85E40]">{row.rate}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Form */}
          <aside className="lg:col-span-5 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8 sticky top-28">
            <h2 className="font-serif text-3xl text-[#2B2623] mb-5">
              {t("legal.formTitle")}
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
                    {t("legal.chooseProperty")}
                  </label>
                  <select
                    value={selectedPropertyId}
                    onChange={(e) => setSelectedPropertyId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  >
                    <option value="">{t("legal.noProperty")}</option>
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
                    {t("legal.docType")}
                  </label>
                  <select
                    value={form.docType}
                    onChange={(e) => setForm((p) => ({ ...p, docType: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                  >
                    {docTypes.map((dt) => (
                      <option key={dt} value={dt}>
                        {dt}
                      </option>
                    ))}
                  </select>
                </div>

                <textarea
                  rows="4"
                  required
                  placeholder={t("legal.notesPlaceholder")}
                  value={form.notes}
                  onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
                >
                  {t("legal.submitCta")}
                </button>
              </form>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
