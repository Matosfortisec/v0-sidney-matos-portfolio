"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Shield, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Trust", href: "#trust" },
  { label: "Skills", href: "#skills" },
  { label: "AI Twin", href: "#ai-twin" },
  { label: "Projects", href: "#projects" },
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "oklch(0.10 0 0 / 0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid oklch(0.22 0 0)" : "1px solid transparent",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "oklch(0.75 0.19 195 / 0.12)",
              border: "1px solid oklch(0.75 0.19 195 / 0.3)",
              boxShadow: "0 0 10px oklch(0.75 0.19 195 / 0.2)",
            }}
          >
            <Shield className="w-4 h-4" style={{ color: "oklch(0.80 0.20 200)" }} />
          </div>
          <span className="text-sm font-semibold tracking-tight" style={{ color: "oklch(0.90 0 0)" }}>
            Sidney Matos
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-[oklch(0.17_0_0)]"
              style={{ color: "oklch(0.60 0 0)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "oklch(0.85 0 0)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "oklch(0.60 0 0)")}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#contractor">
            <Button
              size="sm"
              className="rounded-lg px-5 text-sm font-semibold"
              style={{
                background: "oklch(0.80 0.20 200)",
                color: "oklch(0.08 0 0)",
                boxShadow: "0 0 12px oklch(0.75 0.19 195 / 0.25)",
              }}
            >
              Hire Me
            </Button>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: "oklch(0.60 0 0)" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-4 space-y-1"
          style={{
            background: "oklch(0.10 0 0 / 0.95)",
            backdropFilter: "blur(12px)",
            borderColor: "oklch(0.22 0 0)",
          }}
        >
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium"
              style={{ color: "oklch(0.65 0 0)" }}
            >
              {label}
            </a>
          ))}
          <a href="#contractor" onClick={() => setMobileOpen(false)}>
            <Button
              className="w-full mt-3 rounded-lg font-semibold"
              style={{
                background: "oklch(0.80 0.20 200)",
                color: "oklch(0.08 0 0)",
              }}
            >
              Hire Me
            </Button>
          </a>
        </div>
      )}
    </header>
  );
}
