"use client";

import { useEffect, useState } from "react";
import { navLinks } from "./navLinks";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 hidden md:block transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-sm" : ""
      }`}
    >
      <nav className="max-w-7xl mx-auto px-8 py-4">
        <ul className="flex items-center gap-8 justify-center">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-gray-700 hover:text-black transition-colors font-medium">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
