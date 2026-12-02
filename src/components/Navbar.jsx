import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingBag, Heart, User } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";

const DRAWER_LINKS = [
  { label: "Home", to: "/" },
  { label: "Properties", to: "/properties" },
  { label: "Construction Services", to: "/services" },
  { label: "Building Materials", to: "/materials" },
  { label: "Projects", to: "/projects" },
  { label: "Articles", to: "/articles" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { cart, wishlist, user } = useAtelier();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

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
          {/* Left: Hamburger */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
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
                Properties
              </NavLink>
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  `hover:text-[#B85E40] transition ${isActive ? "text-[#B85E40] font-semibold" : ""}`
                }
              >
                Services
              </NavLink>
              <NavLink
                to="/materials"
                className={({ isActive }) =>
                  `hover:text-[#B85E40] transition ${isActive ? "text-[#B85E40] font-semibold" : ""}`
                }
              >
                Materials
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
              Architecture · Build · Sanctuary
            </span>
          </Link>

          {/* Right: Quick Icons + Get Started */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/dashboard"
              aria-label="Wishlist and Dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs text-[#33394C] hover:bg-[#D6C7B0]/30 transition"
            >
              <Heart className="w-4 h-4" />
              <span>{wishlist.length}</span>
            </Link>

            <Link
              to="/cart"
              aria-label="Material shopping cart"
              className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#D6C7B0] text-xs font-medium text-[#33394C] hover:bg-[#D6C7B0]/30 transition"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{cartCount}</span>
            </Link>

            <Link
              to={user ? "/dashboard" : "/login"}
              aria-label="Account"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-[#33394C] hover:bg-[#D6C7B0]/30 transition"
            >
              <User className="w-4 h-4" />
              <span>{user ? "Dashboard" : "Sign In"}</span>
            </Link>

            <Link
              to="/contact"
              className="px-4 sm:px-5 py-2.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#B85E40] transition"
            >
              Get Started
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
          className={`relative w-full max-w-sm h-full bg-[#F3F0E7] border-r border-[#D6C7B0] p-8 flex flex-col justify-between transition-transform duration-300 ease-out ${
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
                aria-label="Close drawer"
                className="p-2 rounded-full border border-[#D6C7B0] text-[#33394C] hover:bg-[#D6C7B0]/40 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-2">
              {DRAWER_LINKS.map((item) => (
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

          <div className="pt-6 border-t border-[#D6C7B0] flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Link
                to="/dashboard"
                onClick={() => setDrawerOpen(false)}
                className="flex-1 text-center py-2.5 rounded-full border border-[#33394C] text-xs uppercase tracking-[0.14em] font-semibold text-[#33394C] hover:bg-[#33394C] hover:text-[#F3F0E7] transition"
              >
                Dashboard
              </Link>
              <Link
                to="/login"
                onClick={() => setDrawerOpen(false)}
                className="flex-1 text-center py-2.5 rounded-full bg-[#33394C] text-xs uppercase tracking-[0.14em] font-semibold text-[#F3F0E7] hover:bg-[#B85E40] transition"
              >
                {user ? "Account" : "Login"}
              </Link>
            </div>
            <p className="text-xs text-[#77736F] text-center">
              Integrated Luxury Tropical Property Ecosystem
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
