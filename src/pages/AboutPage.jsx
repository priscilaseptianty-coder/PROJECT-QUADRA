import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <main className="paper-texture min-h-screen py-20 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-14">
        <div className="text-center space-y-5">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
            About Atelier Property
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#2B2623]">
            Where Tropical Architecture Meets Trusted Craft.
          </h1>
          <p className="text-base sm:text-lg text-[#77736F] max-w-2xl mx-auto leading-relaxed">
            Founded in Bali and Jakarta, ATELIER PROPERTY unites curated real
            estate, vetted construction professionals, and end-to-end project
            management inside one serene ecosystem.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80"
          alt="Atelier Property Architecture"
          className="w-full rounded-2xl aspect-[16/8] object-cover border border-[#D6C7B0]"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Curated Properties",
              text: "Every villa, residence, and land parcel is evaluated for architectural integrity and legal clarity.",
            },
            {
              title: "Verified Artisans",
              text: "From structural engineers to master teak carpenters, we connect you with proven craftspeople.",
            },
            {
              title: "Managed Projects",
              text: "Plan RAB budgets, construction timelines, and site progress updates effortlessly in one studio.",
            },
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
            Explore Properties
          </Link>
        </div>
      </div>
    </main>
  );
}
