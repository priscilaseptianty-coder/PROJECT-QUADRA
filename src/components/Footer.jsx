import { useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Share2, Globe, Mail, Phone, MapPin } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { showToast } = useAtelier();

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email.trim()) return;
    showToast("Subscribed to Atelier Property Journal.");
    setEmail("");
  }

  return (
    <footer className="bg-[#33394C] text-[#F3F0E7] border-t border-[#D6C7B0]/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-[#F3F0E7]/15">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl tracking-[0.2em] font-semibold">
              ATELIER PROPERTY
            </h3>
            <p className="text-sm text-[#D6C7B0] leading-relaxed">
              An integrated luxury tropical architecture ecosystem uniting curated
              properties, trusted construction artisans, and architectural
              materials.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-full border border-[#F3F0E7]/20 hover:border-[#B85E40] hover:bg-[#B85E40] transition"
              >
                <Camera className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-full border border-[#F3F0E7]/20 hover:border-[#B85E40] hover:bg-[#B85E40] transition"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="https://atelierproperty.id"
                target="_blank"
                rel="noreferrer"
                aria-label="Website"
                className="p-2.5 rounded-full border border-[#F3F0E7]/20 hover:border-[#B85E40] hover:bg-[#B85E40] transition"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D6C7B0] font-semibold mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-[#F3F0E7]/85">
              <li><Link to="/properties" className="hover:text-[#B85E40] transition">Properties</Link></li>
              <li><Link to="/services" className="hover:text-[#B85E40] transition">Construction Services</Link></li>
              <li><Link to="/materials" className="hover:text-[#B85E40] transition">Building Materials</Link></li>
              <li><Link to="/projects" className="hover:text-[#B85E40] transition">Project Management</Link></li>
              <li><Link to="/articles" className="hover:text-[#B85E40] transition">Articles &amp; Journal</Link></li>
              <li><Link to="/about" className="hover:text-[#B85E40] transition">About Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D6C7B0] font-semibold mb-5">
              Contact Studio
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

          {/* Newsletter */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#D6C7B0] font-semibold mb-5">
              Editorial Newsletter
            </h4>
            <p className="text-sm text-[#D6C7B0] mb-4 leading-relaxed">
              Receive private listings, architectural essays, and material
              curations monthly.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-full bg-[#F3F0E7]/10 border border-[#F3F0E7]/20 text-sm text-[#F3F0E7] placeholder:text-[#D6C7B0]/60 focus:outline-none focus:border-[#B85E40]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[#B85E40] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#9D4C31] transition cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D6C7B0]/80">
          <p>© 2026 ATELIER PROPERTY. All rights reserved.</p>
          <p className="tracking-[0.15em] uppercase">
            Crafted for Luxury Tropical Living
          </p>
        </div>
      </div>
    </footer>
  );
}
