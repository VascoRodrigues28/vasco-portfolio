"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

const sections = ["about", "stack", "experience", "projects", "contact"] as const;
type Section = (typeof sections)[number];

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export default function Navbar() {
  const t = useTranslations("Navbar");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<Section>("about");
  const menuButton = useRef<HTMLButtonElement>(null);
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 12, () => false);

  // Highlight the section that crosses the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as Section);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const id of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    // Closing hides the panel, so move focus back to the toggle if it was inside.
    function close() {
      const focusInside = document.getElementById("mobile-navigation")?.contains(document.activeElement) ?? false;
      setMenuOpen(false);
      if (focusInside) menuButton.current?.focus();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }

    function onResize() {
      if (window.matchMedia("(min-width: 64rem)").matches) close();
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const links = sections.map((id) => ({ id, href: `#${id}`, label: t(id) }));

  return (
    <MotionConfig reducedMotion="user">
      <header className="site-header" data-scrolled={scrolled || menuOpen}>
        <div className="scroll-progress" aria-hidden="true" />
        <nav className="site-shell" aria-label={t("label")}>
          <div className="nav-bar">
            <a href="#about" className="brand-link" onClick={() => setMenuOpen(false)}>
              <span className="brand-mark" aria-hidden="true">VR</span>
              <span className="brand-name">Vasco Rodrigues</span>
            </a>

            <ul className="nav-links">
              {links.map((link) => {
                const isActive = active === link.id;

                return (
                  <li key={link.id}>
                    <a href={link.href} className="nav-link" aria-current={isActive ? "true" : undefined}>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="nav-pill"
                          aria-hidden="true"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                        />
                      )}
                      <span className="nav-label">{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="nav-actions">
              <LanguageSwitcher />
              <ThemeToggle label={t("theme")} />
              <button
                ref={menuButton}
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={t(menuOpen ? "closeMenu" : "openMenu")}
                aria-controls="mobile-navigation"
                aria-expanded={menuOpen}
                className="icon-button menu-button"
              >
                {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div id="mobile-navigation" hidden={!menuOpen} className="mobile-nav">
            <ul>
              {links.map((link, index) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="mobile-nav-link"
                    aria-current={active === link.id ? "true" : undefined}
                  >
                    <span className="mono" aria-hidden="true">0{index}</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>
    </MotionConfig>
  );
}
