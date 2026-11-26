
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, ArrowUpRight } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("Navbar");
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: t("about"), href: "#about" },
    { label: t("stack"), href: "#stack" },
    { label: t("experience"), href: "#experience" },
    { label: t("projects"), href: "#projects" },
    { label: t("contact"), href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">

        {/* Logo */}
        <a
          href="#about"
          className="text-xl font-bold tracking-tight text-white"
        >
          Vasco<span className="text-emerald-400">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-emerald-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />

          <a
            href="#contact"
            className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 transition-all hover:bg-emerald-500/20"
          >
            {t("contact")}
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 lg:hidden">
          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t(menuOpen ? "closeMenu" : "openMenu")}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            className="rounded-lg border border-white/10 p-2 text-white transition-colors hover:bg-white/10"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div id="mobile-navigation" hidden={!menuOpen} className="border-t border-white/10 bg-[#09090b] px-6 py-5 lg:hidden">
        <div className="flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-emerald-400"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
