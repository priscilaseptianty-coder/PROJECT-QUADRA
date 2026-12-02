import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  BedDouble,
  Maximize2,
  ShieldCheck,
  Compass,
  Hammer,
  Package,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";
import { formatIDR } from "../data/properties.js";
import { TESTIMONIALS, ARTICLES } from "../data/editorial.js";

export default function HomePage() {
  const { properties, professionals, materials, addToCart } = useAtelier();
  const featuredProperties = properties.slice(0, 3);
  const featuredServices = professionals.slice(0, 6);
  const featuredMaterials = materials.slice(0, 4);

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
              Integrated Property Ecosystem
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-[#F3F0E7] leading-[1.06] mb-6">
              Building Better Spaces, Together.
            </h1>
            <p className="text-lg sm:text-xl text-[#F3F0E7]/85 max-w-2xl leading-relaxed mb-10">
              Your trusted destination for properties, construction services,
              and building materials.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/properties"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition"
              >
                Explore Properties
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-[#F3F0E7]/60 bg-[#F3F0E7]/10 backdrop-blur-xs text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#F3F0E7] hover:text-[#2B2623] transition"
              >
                Discover Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* B. INTRODUCTION SECTION (Terracotta Textured Band inspired by Rama Phala) */}
      <section className="terracotta-texture text-[#F3F0E7] py-24 sm:py-32 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.28em] text-[#F3F0E7]/80">
            The Atelier Philosophy
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
            Everything You Need to Build Your Future.
          </h2>
          <p className="text-base sm:text-lg text-[#F3F0E7]/90 leading-relaxed max-w-2xl mx-auto">
            From finding the perfect property to bringing your dream project to
            life, we connect you with the right people, places, and materials.
          </p>
        </div>
      </section>

      {/* C. EXPLORE OUR SERVICES */}
      <section className="paper-texture py-24 sm:py-32 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
                Three Pillars
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
                Explore Our Services
              </h2>
            </div>
            <p className="text-sm text-[#77736F] max-w-md">
              A seamless architectural journey designed for homeowners,
              developers, and design-led builders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Discover Properties",
                subtitle: "Curated tropical villas, residences & land.",
                to: "/properties",
                img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
              },
              {
                title: "Find Construction Professionals",
                subtitle: "Verified architects, contractors & master artisans.",
                to: "/services",
                img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
              },
              {
                title: "Explore Building Materials",
                subtitle: "Travertine, teak, terracotta & structural supplies.",
                to: "/materials",
                img: "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80",
              },
            ].map((pillar) => (
              <Link
                key={pillar.title}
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
                    Enter <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* D. FEATURED PROPERTIES */}
      <section className="bg-[#FAF8F3] py-24 sm:py-32 px-6 sm:px-8 border-y border-[#D6C7B0]/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
                Curated Residences
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
                Featured Properties
              </h2>
            </div>
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#33394C] hover:text-[#B85E40] transition"
            >
              View All Properties <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProperties.map((prop) => (
              <article
                key={prop.id}
                className="bg-[#F3F0E7] rounded-2xl overflow-hidden border border-[#D6C7B0]/70 flex flex-col group"
              >
                <Link
                  to={`/properties/${prop.id}`}
                  className="aspect-[4/3] overflow-hidden block"
                >
                  <img
                    src={prop.images[0]}
                    alt={prop.title}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="p-7 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-[#77736F] mb-2">
                      <span>{prop.type}</span>
                      <span className="text-[#B85E40] font-semibold">
                        {prop.status}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl text-[#2B2623] mb-1">
                      {prop.title}
                    </h3>
                    <p className="flex items-center gap-1.5 text-sm text-[#77736F]">
                      <MapPin className="w-3.5 h-3.5 text-[#B85E40]" />
                      {prop.location}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#D6C7B0]/70 text-xs text-[#77736F]">
                    <div className="flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[#33394C]" />
                      <span>{prop.buildingArea} m²</span>
                    </div>
                    <div>
                      <span>Land {prop.landArea} m²</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BedDouble className="w-3.5 h-3.5 text-[#33394C]" />
                      <span>{prop.bedrooms} Beds</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="font-serif text-xl font-semibold text-[#2B2623]">
                      {formatIDR(prop.price, prop.status === "For Rent")}
                    </span>
                    <Link
                      to={`/properties/${prop.id}`}
                      className="px-5 py-2.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#B85E40] transition"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. CONSTRUCTION SERVICES */}
      <section className="paper-texture py-24 sm:py-32 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
                Artisans &amp; Specialists
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
                Construction Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#33394C] hover:text-[#B85E40] transition"
            >
              Browse All Professionals <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((pro) => (
              <div
                key={pro.id}
                className="bg-[#FAF8F3] border border-[#D6C7B0]/80 rounded-2xl p-6 flex items-start gap-4 hover:border-[#B85E40] transition"
              >
                <img
                  src={pro.avatar}
                  alt={pro.name}
                  className="w-16 h-16 rounded-full object-cover border border-[#D6C7B0] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#B85E40] font-semibold">
                    {pro.category}
                  </span>
                  <h3 className="font-serif text-xl text-[#2B2623] truncate">
                    {pro.name}
                  </h3>
                  <p className="text-xs text-[#77736F] mt-0.5">
                    {pro.location} · {pro.experience}
                  </p>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#D6C7B0]/60">
                    <span className="text-xs font-semibold text-[#33394C]">
                      {pro.estimatedRate}
                    </span>
                    <Link
                      to="/services"
                      className="text-xs font-semibold text-[#B85E40] hover:underline"
                    >
                      Request Quote →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. BUILDING MATERIALS */}
      <section className="bg-[#FAF8F3] py-24 sm:py-32 px-6 sm:px-8 border-y border-[#D6C7B0]/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
                Material Atelier
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
                Building Materials
              </h2>
            </div>
            <Link
              to="/materials"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#33394C] hover:text-[#B85E40] transition"
            >
              Explore Material Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredMaterials.map((mat) => (
              <article
                key={mat.id}
                className="bg-[#F3F0E7] border border-[#D6C7B0]/80 rounded-2xl overflow-hidden flex flex-col group"
              >
                <Link
                  to={`/materials/${mat.id}`}
                  className="aspect-square overflow-hidden block"
                >
                  <img
                    src={mat.image}
                    alt={mat.name}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#77736F]">
                      {mat.category}
                    </span>
                    <h3 className="font-serif text-xl text-[#2B2623] mt-1">
                      {mat.name}
                    </h3>
                    <p className="text-xs text-[#77736F] mt-1">
                      {mat.storeName} · {mat.storeLocation}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#D6C7B0]/70">
                    <span className="text-sm font-semibold text-[#2B2623]">
                      IDR {new Intl.NumberFormat("id-ID").format(mat.price)}
                    </span>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/materials/${mat.id}`}
                        className="text-xs font-semibold text-[#33394C] hover:text-[#B85E40]"
                      >
                        View Product
                      </Link>
                      <button
                        type="button"
                        onClick={() => addToCart(mat, 1)}
                        className="px-3 py-1.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-[11px] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
                      >
                        + Cart
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* G. HOW IT WORKS (Discover, Connect, Build) */}
      <section className="paper-texture py-24 sm:py-28 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
              Seamless Process
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                step: "01",
                icon: Compass,
                title: "Discover",
                desc: "Browse architectural villas, verified builders, and natural stone or timber suppliers in one curated space.",
              },
              {
                step: "02",
                icon: Hammer,
                title: "Connect",
                desc: "Schedule private property viewings, request transparent quotes, and compare material store pricing.",
              },
              {
                step: "03",
                icon: Package,
                title: "Build",
                desc: "Manage RAB budgets, construction timelines, material checklists, and progress photos from start to handover.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="bg-[#FAF8F3] border border-[#D6C7B0]/80 rounded-2xl p-8 text-left space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl text-[#B85E40]">
                      {item.step}
                    </span>
                    <Icon className="w-6 h-6 text-[#33394C]" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#2B2623]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#77736F] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* H. WHY CHOOSE US */}
      <section className="terracotta-texture text-[#F3F0E7] py-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.24em] text-[#F3F0E7]/80">
              Our Commitment
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl mt-2 mb-6">
              Why Choose Atelier Property
            </h2>
            <p className="text-base text-[#F3F0E7]/85 leading-relaxed max-w-xl">
              Every listing, artisan, and material supplier passes a studio-grade
              curation process so your architectural vision unfolds with clarity
              and peace of mind.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: "Trusted Professionals",
                desc: "Vetted architects, contractors, and master tradespeople with verified portfolios.",
              },
              {
                icon: CheckCircle2,
                title: "Verified Listings",
                desc: "Every residence and land parcel is checked for legal clarity and architectural merit.",
              },
              {
                icon: Sparkles,
                title: "Transparent Pricing",
                desc: "Compare material store rates and structure your RAB budget with zero surprises.",
              },
              {
                icon: Compass,
                title: "Convenient Services",
                desc: "From discovery to site progress tracking, manage your entire build in one place.",
              },
            ].map((feat) => {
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

      {/* I. TESTIMONIALS */}
      <section className="paper-texture py-24 sm:py-28 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
              Client Stories
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
              Words of Trust
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((item) => (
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
        </div>
      </section>

      {/* J. LATEST ARTICLES */}
      <section className="bg-[#FAF8F3] py-24 sm:py-28 px-6 sm:px-8 border-t border-[#D6C7B0]/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
                The Journal
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#2B2623] mt-2">
                Latest Articles
              </h2>
            </div>
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[#33394C] hover:text-[#B85E40] transition"
            >
              Read All Articles <ArrowRight className="w-4 h-4" />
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
                    Read Essay →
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
