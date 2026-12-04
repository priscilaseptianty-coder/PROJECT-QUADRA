import { Mail } from "lucide-react";

/**
 * Shared WhatsApp and Email action buttons for Construction Services sections.
 */
export default function ContactButtons({ className = "pt-4" }) {
  return (
    <div
      className={`border-t border-[#D6C7B0]/70 flex flex-wrap items-center gap-4 ${className}`}
    >
      <a
        href="https://wa.me/6282145679888"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#B85E40] text-[#F3F0E7] text-sm sm:text-base font-medium hover:bg-[#9D4C31] active:scale-[0.98] cursor-pointer transition"
      >
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          className="w-5 h-5 shrink-0 rounded-full ring-1 ring-white/80"
        >
          <circle cx="16" cy="16" r="16" fill="#25D366" />
          <path
            fill="#FFFFFF"
            d="M23.5 8.4A10.5 10.5 0 0 0 7 21.1L5.5 26.5l5.5-1.4A10.5 10.5 0 0 0 23.5 8.4Zm-7.4 16.4a8.7 8.7 0 0 1-4.4-1.2l-.3-.2-3.3.9.9-3.2-.2-.3a8.7 8.7 0 1 1 7.3 4Zm4.8-6.5c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6 0a7.2 7.2 0 0 1-2.1-1.3 7.9 7.9 0 0 1-1.5-1.8c-.2-.3 0-.4.1-.6l.4-.5.2-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3a2.9 2.9 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7s1.9 2.9 4.5 4a6.4 6.4 0 0 0 1.5.5 3.6 3.6 0 0 0 1.6-.1 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z"
          />
        </svg>
        <span>WhatsApp</span>
      </a>
      <a
        href="mailto:atelierproperty@gmail.com"
        className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#B85E40] text-[#F3F0E7] text-sm sm:text-base font-medium hover:bg-[#9D4C31] active:scale-[0.98] cursor-pointer transition"
      >
        <Mail aria-hidden="true" className="w-5 h-5 shrink-0" />
        <span>Email</span>
      </a>
    </div>
  );
}
