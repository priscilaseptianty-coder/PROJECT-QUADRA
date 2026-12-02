import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useAtelier } from "../context/AtelierContext.jsx";

export default function ContactPage() {
  const { sendContactMessage } = useAtelier();
  const [form, setForm] = useState({ name: "", email: "", topic: "Property Inquiry", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    sendContactMessage(form);
    setSent(true);
    setForm({ name: "", email: "", topic: "Property Inquiry", message: "" });
  }

  return (
    <main className="paper-texture min-h-screen py-16 px-6 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs uppercase tracking-[0.24em] text-[#B85E40] font-semibold">
            Concierge Desk
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2B2623]">
            Begin a Conversation.
          </h1>
          <p className="text-sm text-[#77736F] leading-relaxed">
            Whether you are acquiring a tropical villa, planning a custom build,
            or sourcing materials, our advisors are ready to assist.
          </p>
          <div className="space-y-4 pt-4 text-sm text-[#2B2623]">
            <p className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#B85E40]" />
              Jl. Raya Pengosekan, Ubud, Bali
            </p>
            <p className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#B85E40]" />
              +62 361 975 882
            </p>
            <p className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#B85E40]" />
              concierge@atelierproperty.id
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#FAF8F3] border border-[#D6C7B0] rounded-2xl p-8">
          {sent ? (
            <div className="text-center py-10 space-y-4">
              <h2 className="font-serif text-3xl text-[#2B2623]">
                Thank You for Reaching Out
              </h2>
              <p className="text-sm text-[#77736F]">
                Our concierge team will respond within one business day.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-6 py-3 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.14em] cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  className="px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  className="px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
                />
              </div>
              <select
                value={form.topic}
                onChange={(e) => setForm((p) => ({ ...p, topic: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              >
                <option>Property Inquiry</option>
                <option>Construction &amp; Renovation</option>
                <option>Building Materials</option>
                <option>Partnership</option>
              </select>
              <textarea
                rows="4"
                required
                placeholder="Tell us about your property or project..."
                value={form.message}
                onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[#F3F0E7] border border-[#D6C7B0] text-sm"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#33394C] text-[#F3F0E7] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B85E40] transition cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
