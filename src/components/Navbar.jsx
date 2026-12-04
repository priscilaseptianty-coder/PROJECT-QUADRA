import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-full border border-[#D6C7B0] bg-[#FAF8F3] p-0.5 ${
        compact ? "text-[11px]" : "text-xs"
      }`}
    >
      {["en", "id"].map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            className={`px-2.5 py-1 rounded-full uppercase tracking-[0.14em] font-semibold transition cursor-pointer ${
              active
                ? "bg-[#33394C] text-[#F3F0E7]"
                : "text-[#77736F] hover:text-[#2B2623]"
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { t } = useLanguage();

  const drawerLinks = [
    { label: t("nav.home"), to: "/" },
    { label: t("nav.properties"), to: "/properties" },
    { label: t("nav.services"), to: "/services" },
    { label: t("nav.vendors"), to: "/vendors" },
    { label: t("nav.articles"), to: "/articles" },
    { label: t("nav.about"), to: "/about" },
    { label: t("nav.contact"), to: "/contact" },
  ];

  useEffect(() => {
    if (!drawerOpen) return;
    function onKey(e) {
      if (e.key === "Escape") setDrawerOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F3F0E7]/90 backdrop-blur-md border-b border-[#D6C7B0]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Left: Hamburger + Desktop Nav */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t("nav.openMenu")}
              className="p-2.5 rounded-full border border-[#D6C7B0] text-[#33394C] hover:bg-[#D6C7B0]/30 transition cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <nav className="hidden lg:flex items-center gap-6 text-xs uppercase tracking-[0.16em] font-medium text-[#77736F]">
              <NavLink
                to="/properties"
                className={({ isActive }) =>
                  `hover:text-[#B85E40] transition ${isActive ? "text-[#B85E40] font-semibold" : ""}`
                }
              >
                {t("nav.properties")}
              </NavLink>
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `hover:text-[#B85E40] transition ${isActive ? "text-[#B85E40] font-semibold" : ""}`
                }
              >
                {t("nav.services")}
              </NavLink>
              <NavLink
                to="/vendors"
                className={({ isActive }) =>
                  `hover:text-[#B85E40] transition ${isActive ? "text-[#B85E40] font-semibold" : ""}`
                }
              >
                {t("nav.vendors")}
              </NavLink>
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <Link
            to="/"
            className="text-center group flex flex-col items-center"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.22em] font-semibold text-[#2B2623] uppercase group-hover:text-[#B85E40] transition">
              ATELIER PROPERTY
            </span>
            <span className="text-[10px] tracking-[0.28em] uppercase text-[#77736F] hidden sm:block">
              {t("common.brandTagline")}
            </span>
          </Link>

          {/* Right: Language Switcher + Get Started */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <LanguageSwitcher compact />
            <Link
              to="/contact"
              className="hidden sm:inline-flex px-4 sm:px-5 py-2.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#B85E40] transition"
            >
              {t("common.getStarted")}
            </Link>
          </div>
        </div>
      </header>

      {/* Slide-in Left Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          drawerOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#2B2623]/45 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        />
        <aside
          className={`relative w-full max-w-sm h-full bg-[#F3F0E7] border-r border-[#D6C7B0] p-8 flex flex-col justify-between transition-transform duration-300 ease-out overflow-y-auto ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#D6C7B0]">
              <span className="font-serif text-lg tracking-[0.2em] font-semibold text-[#2B2623]">
                ATELIER PROPERTY
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={t("nav.closeMenu")}
                className="p-2 rounded-full border border-[#D6C7B0] text-[#33394C] hover:bg-[#D6C7B0]/40 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-2">
              {drawerLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setDrawerOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl font-serif text-2xl transition ${
                      isActive
                        ? "bg-[#B85E40]/12 text-[#B85E40] font-semibold"
                        : "text-[#2B2623] hover:bg-[#D6C7B0]/30"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#D6C7B0] flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.16em] text-[#77736F] font-semibold">
                {t("nav.language")}
              </span>
              <LanguageSwitcher />
            </div>
            <Link
              to="/contact"
              onClick={() => setDrawerOpen(false)}
              className="w-full text-center py-3 rounded-full bg-[#33394C] text-xs uppercase tracking-[0.14em] font-semibold text-[#F3F0E7] hover:bg-[#B85E40] transition"
            >
              {t("common.getStarted")}
            </Link>
            <p className="text-xs text-[#77736F] text-center">
              {t("common.ecosystemTagline")}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
