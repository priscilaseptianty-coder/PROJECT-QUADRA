import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";

/**
 * Dedicated client testimonials page with the review submission form first,
 * followed by all published client stories below.
 */
export default function TestimonialsPage() {
  const { testimonials, addTestimonial } = useAtelier();
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    role: "",
    quote: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.quote.trim()) return;
    addTestimonial(form);
    setForm({ name: "", role: "", quote: "" });
  }

  return (
    <main className="paper-texture min-h-screen py-14 sm:py-16 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto space-y-14">
        {/* Top Header + Direct Write Review Form */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#77736F] hover:text-[#B85E40] transition mb-4"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {t("testimonials.back")}
              </Link>
              <span className="block text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
                {t("testimonials.badge")}
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
                {t("testimonials.title")}
              </h1>
              <p className="text-sm sm:text-base text-[#77736F] mt-2 max-w-2xl">
                {t("testimonials.subtitle")}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-7 sm:p-10 space-y-5 shadow-xs"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="review-name"
                  className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#33394C] mb-2"
                >
                  {t("testimonials.nameLabel")}
                </label>
                <input
                  id="review-name"
                  type="text"
                  required
                  placeholder="e.g. Nadia & Putra Pratama"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm text-[#2B2623] placeholder:text-[#77736F]/70 focus:outline-none focus:border-[#B85E40]"
                />
              </div>
              <div>
                <label
                  htmlFor="review-role"
                  className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#33394C] mb-2"
                >
                  {t("testimonials.roleLabel")}
                </label>
                <input
                  id="review-role"
                  type="text"
                  placeholder="e.g. Villa Homeowner, Seminyak"
                  value={form.role}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, role: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm text-[#2B2623] placeholder:text-[#77736F]/70 focus:outline-none focus:border-[#B85E40]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="review-quote"
                className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#33394C] mb-2"
              >
                {t("testimonials.quoteLabel")}
              </label>
              <textarea
                id="review-quote"
                required
                rows={4}
                placeholder="Tell us about your experience building, renovating, or finding your property with Atelier Property..."
                value={form.quote}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, quote: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm text-[#2B2623] placeholder:text-[#77736F]/70 focus:outline-none focus:border-[#B85E40] resize-y"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B85E40] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#9D4C31] active:scale-[0.98] transition cursor-pointer"
              >
                <span>{t("testimonials.publishBtn")}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </section>

        {/* Below: All Other Client Testimonials */}
        <section className="space-y-8 pt-4 border-t border-[#D6C7B0]/70">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
                {t("home.storiesTitle")}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2B2623] mt-1">
                {t("testimonials.allStories")} ({testimonials.length})
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="bg-[#FAF8F3] border border-[#D6C7B0]/80 rounded-2xl p-8 flex flex-col justify-between gap-6"
              >
                <p className="font-serif italic text-xl text-[#2B2623] leading-relaxed">
                  “{item.quote}”
                </p>
                <footer className="pt-4 border-t border-[#D6C7B0]/60">
                  <strong className="block text-sm text-[#2B2623]">
                    {item.name}
                  </strong>
                  <span className="text-xs text-[#77736F]">{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
