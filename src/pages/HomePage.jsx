import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Compass,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { useLanguage } from "../context/LanguageContext.jsx";
import ContactButtons from "../components/ContactButtons.jsx";
import { ARTICLES } from "../data/editorial.js";

function getVisibleTestimonialCount() {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  return 3;
}

export default function HomePage() {
  const { testimonials } = useAtelier();
  const { t } = useLanguage();
  const [visibleCount, setVisibleCount] = useState(getVisibleTestimonialCount);
  const [storyIndex, setStoryIndex] = useState(0);
  const [isStoryPaused, setIsStoryPaused] = useState(false);

  const maxStoryIndex = Math.max(0, testimonials.length - visibleCount);
  const clampedStoryIndex = Math.min(storyIndex, maxStoryIndex);

  useEffect(() => {
    function handleResize() {
      setVisibleCount(getVisibleTestimonialCount());
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isStoryPaused || maxStoryIndex === 0) return;
    const timer = setInterval(() => {
      setStoryIndex((prev) => (prev >= maxStoryIndex ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [isStoryPaused, maxStoryIndex]);

  const pillars = [
    {
      title: t("home.pillar1Title"),
      subtitle: t("home.pillar1Sub"),
      to: "/properties",
      img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: t("home.pillar2Title"),
      subtitle: t("home.pillar2Sub"),
      to: "/services",
      img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: t("home.pillar3Title"),
      subtitle: t("home.pillar3Sub"),
      to: "/vendors",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const commitments = [
    {
      icon: ShieldCheck,
      title: t("home.why1Title"),
      desc: t("home.why1Desc"),
    },
    {
      icon: CheckCircle2,
      title: t("home.why2Title"),
      desc: t("home.why2Desc"),
    },
    {
      icon: Sparkles,
      title: t("home.why3Title"),
      desc: t("home.why3Desc"),
    },
    {
      icon: Compass,
      title: t("home.why4Title"),
      desc: t("home.why4Desc"),
    },
  ];

  return (
    <main>
      {/* A. HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85"
          alt="Luxury tropical architecture villa"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2B2623]/80 via-[#2B2623]/55 to-[#2B2623]/25" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-24 w-full">
          <div className="max-w-3xl animate-fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full border border-[#F3F0E7]/35 bg-[#F3F0E7]/10 backdrop-blur-xs text-[#F3F0E7] text-xs uppercase tracking-[0.24em] mb-8">
              {t("home.heroBadge")}
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-[#F3F0E7] leading-[1.06] mb-6">
              {t("home.heroTitle")}
            </h1>
            <p className="text-lg sm:text-xl text-[#F3F0E7]/85 max-w-2xl leading-relaxed mb-10">
              {t("home.heroSubtitle")}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/properties"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition"
              >
                {t("home.heroPrimaryCta")}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-[#F3F0E7]/60 bg-[#F3F0E7]/10 backdrop-blur-xs text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#F3F0E7] hover:text-[#2B2623] transition"
              >
                {t("home.heroSecondaryCta")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* B. INTRODUCTION SECTION */}
      <section className="terracotta-texture text-[#F3F0E7] py-24 sm:py-32 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.28em] text-[#F3F0E7]/80">
            {t("home.philLabel")}
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
            {t("home.philTitle")}
          </h2>
          <p className="text-base sm:text-lg text-[#F3F0E7]/90 leading-relaxed max-w-2xl mx-auto">
            {t("home.philBody")}
          </p>
        </div>
      </section>

      {/* C. EXPLORE OUR SERVICES */}
      <section className="paper-texture py-24 sm:py-32 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
                {t("home.pillarsLabel")}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
                {t("home.pillarsTitle")}
              </h2>
            </div>
            <p className="text-sm text-[#77736F] max-w-md">
              {t("home.pillarsSubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <Link
                key={pillar.to}
                to={pillar.to}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] block shadow-sm"
              >
                <img
                  src={pillar.img}
                  alt={pillar.title}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B2623]/85 via-[#2B2623]/25 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-8 text-[#F3F0E7]">
                  <h3 className="font-serif text-3xl font-medium mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#F3F0E7]/85 mb-4">
                    {pillar.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#D6C7B0] group-hover:text-[#F3F0E7] transition">
                    {t("common.exploreMore")} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* D. CONSTRUCTION SERVICES */}
      <section className="bg-[#FAF8F3] py-24 sm:py-32 px-6 sm:px-8 border-y border-[#D6C7B0]/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
                {t("home.servicesLabel")}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
                {t("home.servicesTitle")}
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#33394C] hover:text-[#B85E40] transition"
            >
              {t("home.servicesCta")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-[#F3F0E7] border border-[#D6C7B0] rounded-2xl p-8 sm:p-12 max-w-4xl space-y-6">
            <p className="font-dm-sans font-normal text-xl sm:text-2xl text-[#2B2623] leading-relaxed">
              {t("home.servicesQuote")}
            </p>
            <p className="text-base text-[#77736F] leading-relaxed">
              {t("home.servicesPrompt")}
            </p>
            <ContactButtons className="pt-4" />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="terracotta-texture text-[#F3F0E7] py-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#F3F0E7]/80">
              {t("home.whyLabel")}
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl mt-2 mb-6">
              {t("home.whyTitle")}
            </h2>
            <p className="text-base text-[#F3F0E7]/85 leading-relaxed max-w-xl">
              {t("home.whyBody")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {commitments.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-[#F3F0E7]/10 backdrop-blur-xs border border-[#F3F0E7]/20 rounded-2xl p-6 space-y-2"
                >
                  <Icon className="w-5 h-5 text-[#D6C7B0]" />
                  <h3 className="font-serif text-2xl">{feat.title}</h3>
                  <p className="text-xs text-[#F3F0E7]/85 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="paper-texture py-24 sm:py-28 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
              {t("home.storiesLabel")}
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
              {t("home.storiesTitle")}
            </h2>
          </div>

          <div
            onMouseEnter={() => setIsStoryPaused(true)}
            onMouseLeave={() => setIsStoryPaused(false)}
            className="overflow-hidden -mx-3"
          >
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{
                transform: `translateX(-${(clampedStoryIndex * 100) / visibleCount}%)`,
              }}
            >
              {testimonials.map((item) => (
                <div
                  key={item.id}
                  style={{ flex: `0 0 ${100 / visibleCount}%` }}
                  className="px-3"
                >
                  <blockquote className="h-full bg-[#FAF8F3] border border-[#D6C7B0]/80 rounded-2xl p-8 flex flex-col justify-between gap-6">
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
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {Array.from({ length: maxStoryIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Show testimonial slide ${idx + 1}`}
                  onClick={() => setStoryIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    clampedStoryIndex === idx
                      ? "w-7 bg-[#B85E40]"
                      : "w-2 bg-[#D6C7B0] hover:bg-[#B85E40]/60"
                  }`}
                />
              ))}
            </div>

            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition"
            >
              <span>{t("home.storiesCta")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section className="bg-[#FAF8F3] py-24 sm:py-28 px-6 sm:px-8 border-t border-[#D6C7B0]/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
                {t("home.journalLabel")}
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
                {t("home.journalTitle")}
              </h2>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#33394C] hover:text-[#B85E40] transition"
            >
              {t("home.journalCta")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ARTICLES.map((article) => (
              <article
                key={article.id}
                className="bg-[#F3F0E7] border border-[#D6C7B0]/80 rounded-2xl overflow-hidden flex flex-col group"
              >
                <Link
                  to={`/articles/${article.id}`}
                  className="aspect-[16/10] overflow-hidden block"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#77736F] mb-2">
                      <span className="text-[#B85E40] font-semibold">
                        {article.category}
                      </span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#2B2623] leading-snug mb-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-[#77736F] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/articles/${article.id}`}
                    className="text-xs uppercase tracking-[0.16em] font-semibold text-[#33394C] hover:text-[#B85E40] transition"
                  >
                    {t("home.readEssay")}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
