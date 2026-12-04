import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <main className="paper-texture min-h-screen py-20 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-14">
        <div className="text-center space-y-5">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
            {t("about.badge")}
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#2B2623]">
            {t("about.title")}
          </h1>
          <p className="text-base sm:text-lg text-[#77736F] max-w-2xl mx-auto leading-relaxed">
            {t("about.body")}
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
          alt="Atelier Property Architecture"
          className="w-full rounded-2xl aspect-[16/8] object-cover border border-[#D6C7B0]"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: t("about.c1Title"), text: t("about.c1Text") },
            { title: t("about.c2Title"), text: t("about.c2Text") },
            { title: t("about.c3Title"), text: t("about.c3Text") },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 space-y-2"
            >
              <h2 className="font-serif text-2xl text-[#2B2623]">
                {item.title}
              </h2>
              <p className="text-sm text-[#77736F] leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/properties"
            className="inline-block px-8 py-4 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition"
          >
            {t("about.cta")}
          </Link>
        </div>
      </div>
    </main>
  );
}
