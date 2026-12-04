import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#33394C] text-[#F3F0E7] border-t border-[#D6C7B0]/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-16 border-b border-[#F3F0E7]/15">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl tracking-[0.2em] font-semibold">
              ATELIER PROPERTY
            </h3>
            <p className="text-sm text-[#D6C7B0] leading-relaxed">
              {t("footer.description")}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-full border border-[#F3F0E7]/20 hover:border-[#B85E40] hover:bg-[#B85E40] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="w-4 h-4"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://wa.me/6282145679888"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2.5 rounded-full border border-[#F3F0E7]/20 hover:border-[#B85E40] hover:bg-[#B85E40] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-4 h-4"
                >
                  <path d="M19.07 4.93A9.9 9.9 0 0 0 3.45 16.87L2 22l5.26-1.38A9.9 9.9 0 0 0 19.07 4.93Zm-7.07 15.3a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 1 1 6.97 3.86Zm4.51-6.16c-.25-.12-1.46-.72-1.69-.8s-.39-.13-.56.12-.64.8-.79.97-.29.18-.54.06a6.75 6.75 0 0 1-2-1.23 7.45 7.45 0 0 1-1.38-1.72c-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43s.16-.25.25-.41a.45.45 0 0 0-.02-.43c-.06-.13-.56-1.34-.76-1.84s-.41-.42-.56-.43h-.47a.91.91 0 0 0-.66.31 2.78 2.78 0 0 0-.87 2.07c0 1.22.89 2.4 1.01 2.57s1.75 2.67 4.24 3.74a14.4 14.4 0 0 0 1.42.52 3.42 3.42 0 0 0 1.56.1 2.56 2.56 0 0 0 1.67-1.18 2.08 2.08 0 0 0 .14-1.18c-.06-.1-.22-.16-.47-.28Z" />
                </svg>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="p-2.5 rounded-full border border-[#F3F0E7]/20 hover:border-[#B85E40] hover:bg-[#B85E40] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-4 h-4"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.3 6.3 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.85 4.85 0 0 1-1-.1Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D6C7B0] font-semibold mb-5">
              {t("footer.navigation")}
            </h4>
            <ul className="space-y-3 text-sm text-[#F3F0E7]/85">
              <li>
                <Link to="/properties" className="hover:text-[#B85E40] transition">
                  {t("nav.properties")}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#B85E40] transition">
                  {t("nav.services")}
                </Link>
              </li>
              <li>
                <Link to="/vendors" className="hover:text-[#B85E40] transition">
                  {t("nav.vendors")}
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-[#B85E40] transition">
                  {t("nav.articles")}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#B85E40] transition">
                  {t("nav.about")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D6C7B0] font-semibold mb-5">
              {t("footer.contactStudio")}
            </h4>
            <ul className="space-y-3.5 text-sm text-[#F3F0E7]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B85E40] mt-0.5 shrink-0" />
                <span>Jl. Raya Pengosekan, Ubud, Bali &amp; Kemang, Jakarta</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B85E40] shrink-0" />
                <span>+62 361 975 882</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B85E40] shrink-0" />
                <span>concierge@atelierproperty.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D6C7B0]/80">
          <p>{t("footer.rights")}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/admin"
              className="tracking-[0.15em] uppercase font-semibold text-[#F3F0E7] hover:text-[#B85E40] transition"
            >
              {t("footer.admin")}
            </Link>
            <span aria-hidden="true" className="text-[#D6C7B0]/40">
              ·
            </span>
            <p className="tracking-[0.15em] uppercase">
              {t("footer.craftedFor")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
