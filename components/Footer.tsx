import { siteConfig } from "@/config";
import SocialLinks from "./SocialLinks";
import { navLinks } from "./navLinks";

export default function Footer() {
  return (
    <footer className="relative bg-gray-50 border-t border-gray-200">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold text-gray-800">{siteConfig.name}</h3>
            <p className="text-base text-gray-600">{siteConfig.title}</p>
            <div className="flex gap-x-6">
              <SocialLinks
                linkClassName="text-gray-600 transition-colors duration-300 hover:text-[var(--accent-color)]"
                iconClassName="h-6 w-6"
              />
            </div>
          </div>

          <div className="hidden md:flex flex-col md:items-end gap-4">
            <nav className="flex gap-x-8">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-gray-600 hover:text-gray-800 transition-colors">
                  {link.label}
                </a>
              ))}
            </nav>
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative pattern */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <svg aria-hidden="true" className="absolute bottom-0 left-0 w-full h-24 text-gray-100">
          <pattern id="footer-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M0 50 Q 25 40, 50 50 T 100 50" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.4" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#footer-pattern)" />
        </svg>
      </div>
    </footer>
  );
}
