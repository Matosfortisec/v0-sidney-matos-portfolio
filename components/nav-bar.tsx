"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function NavBar() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "oklch(0.10 0 0 / 0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid oklch(0.22 0 0)" : "1px solid transparent",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-mono font-bold text-base tracking-tight" style={{ color: "oklch(0.80 0.20 200)" }}>
            SM
          </span>
          <span className="hidden sm:block font-mono text-sm" style={{ color: "oklch(0.45 0 0)" }}>
            /{" "}
            <span
              className="transition-colors duration-200 group-hover:text-electric"
              style={{ color: "oklch(0.75 0 0)" }}
            >
              sidney.matos
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: "oklch(0.55 0 0)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.80 0.20 200)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.55 0 0)")}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* Language switcher pill */}
          <div
            className="flex items-center rounded-full p-0.5"
            style={{
              background: "oklch(0.15 0 0)",
              border: "1px solid oklch(0.22 0 0)",
            }}
          >
            {(["en", "pt"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-widest transition-all duration-200"
                style={
                  lang === l
                    ? { background: "oklch(0.80 0.20 200)", color: "oklch(0.10 0 0)" }
                    : { color: "oklch(0.50 0 0)" }
                }
              >
                {l}
              </button>
            ))}
          </div>

          {/* Hire CTA */}
          <a
            href="https://wa.me/244933026378"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200"
            style={{
              border: "1px solid oklch(0.80 0.20 200 / 0.6)",
              color: "oklch(0.80 0.20 200)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "oklch(0.80 0.20 200)";
              (e.currentTarget as HTMLElement).style.color = "oklch(0.10 0 0)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "transparent";
              (e.currentTarget as HTMLElement).style.color = "oklch(0.80 0.20 200)";
            }}
          >
            {t.nav.hire}
          </a>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 transition-colors"
            style={{ color: "oklch(0.55 0 0)" }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden"
            style={{
              background: "oklch(0.11 0 0 / 0.96)",
              backdropFilter: "blur(16px)",
              borderBottom: "1px solid oklch(0.22 0 0)",
            }}
          >
            <div className="flex flex-col gap-0 px-6 py-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-sm font-medium transition-colors"
                  style={{
                    color: "oklch(0.55 0 0)",
                    borderBottom: "1px solid oklch(0.18 0 0)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.80 0.20 200)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.55 0 0)")}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://wa.me/244933026378"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex justify-center items-center px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
                style={{
                  border: "1px solid oklch(0.80 0.20 200 / 0.6)",
                  color: "oklch(0.80 0.20 200)",
                }}
              >
                {t.nav.hire}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
