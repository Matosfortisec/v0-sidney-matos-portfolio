"use client";

import { useEffect, useRef, useState } from "react";
import { Shield, Lock, Award, CheckCircle2 } from "lucide-react";

const TRUST_POINTS = [
  { icon: Shield, label: "Zero-Trust Architecture", desc: "Enterprise-grade security patterns applied to every system." },
  { icon: Lock, label: "Encryption Standards", desc: "Data-at-rest and in-transit encrypted to Harvard specifications." },
  { icon: Award, label: "CS50 Cybersecurity", desc: "Certified by HarvardX — one of the most rigorous programs available." },
  { icon: CheckCircle2, label: "Secure SDLC", desc: "Security embedded from architecture to deployment — not bolted on." },
];

export function HarvardBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-20 px-4 overflow-hidden" id="trust">
      {/* Top and bottom accent lines */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.75 0.19 195 / 0.4), transparent)" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.75 0.19 195 / 0.4), transparent)" }}
        aria-hidden="true"
      />

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, oklch(0.75 0.19 195 / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-mono tracking-widest uppercase"
            style={{
              background: "oklch(0.75 0.19 195 / 0.10)",
              border: "1px solid oklch(0.75 0.19 195 / 0.3)",
              color: "oklch(0.80 0.20 200)",
            }}
          >
            <Shield className="w-3 h-3" /> Authority Signal
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-balance"
            style={{ color: "oklch(0.96 0 0)" }}
          >
            Harvard-Grade Security.{" "}
            <span style={{ color: "oklch(0.80 0.20 200)" }}>Not a buzzword.</span>
          </h2>
          <p className="mt-3 text-base max-w-xl mx-auto" style={{ color: "oklch(0.55 0 0)" }}>
            Certified in Cybersecurity by HarvardX — every system I architect inherits enterprise-level threat models.
          </p>
        </div>

        {/* Trust points grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST_POINTS.map(({ icon: Icon, label, desc }, i) => (
            <div
              key={label}
              className={`relative p-5 rounded-xl border transition-all duration-700 group`}
              style={{
                background: "oklch(0.13 0 0)",
                borderColor: "oklch(0.22 0 0)",
                transitionDelay: `${i * 100}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{
                  background: "oklch(0.75 0.19 195 / 0.12)",
                  border: "1px solid oklch(0.75 0.19 195 / 0.25)",
                }}
              >
                <Icon className="w-5 h-5" style={{ color: "oklch(0.80 0.20 200)" }} />
              </div>
              <h3 className="text-sm font-semibold mb-2" style={{ color: "oklch(0.90 0 0)" }}>
                {label}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: "oklch(0.52 0 0)" }}>
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Credential strip */}
        <div
          className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 py-5 px-8 rounded-2xl border transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{
            background: "oklch(0.75 0.19 195 / 0.06)",
            borderColor: "oklch(0.75 0.19 195 / 0.25)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
              style={{
                background: "oklch(0.75 0.19 195 / 0.15)",
                border: "2px solid oklch(0.75 0.19 195 / 0.5)",
                color: "oklch(0.80 0.20 200)",
                boxShadow: "0 0 16px oklch(0.75 0.19 195 / 0.25)",
              }}
            >
              H
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: "oklch(0.90 0 0)" }}>
                HarvardX · CS50 Cybersecurity
              </p>
              <p className="text-xs" style={{ color: "oklch(0.52 0 0)" }}>
                Certificate of Completion · Verified
              </p>
            </div>
          </div>
          <div
            className="hidden sm:block w-px h-10"
            style={{ background: "oklch(0.75 0.19 195 / 0.2)" }}
            aria-hidden="true"
          />
          <p className="text-xs font-mono text-center sm:text-left" style={{ color: "oklch(0.52 0 0)" }}>
            One of the world's most rigorous computer science programs,<br />
            trusted by 4M+ learners globally.
          </p>
        </div>
      </div>
    </section>
  );
}
