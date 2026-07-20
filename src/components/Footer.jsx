import { Facebook, Twitter, Instagram, Youtube, ArrowUp } from "lucide-react";

const socialLinks = [
  { Icon: Facebook, href: "https://facebook.com" },
  { Icon: Twitter, href: "https://twitter.com" },
  { Icon: Instagram, href: "https://instagram.com" },
  { Icon: Youtube, href: "https://youtube.com" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1c1c1c] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="text-2xl font-extrabold">
          <span className="bg-[#f6c9ac] text-gray-900 px-2 py-1">Decoration</span>
          <span className="text-orange-500">.</span>
        </div>

        <div className="text-sm leading-relaxed text-gray-400">
          <p>123 Maple Grove Lane</p>
          <p>Riverside, TX 76051</p>
        </div>

        <div className="text-sm leading-relaxed text-gray-400">
          <p>(001) 88451234</p>
          <p>(001) 88455438</p>
        </div>

        <div className="flex gap-3">
          {socialLinks.map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Social link"
              className="w-9 h-9 border border-gray-600 flex items-center justify-center rounded hover:bg-gray-700 hover:border-gray-500 transition-colors duration-300"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-700 py-6 text-center relative">
        <p className="text-xs text-gray-500">© 2026 All rights reserved.</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center hover:bg-gray-700 transition-colors duration-300"
        >
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
