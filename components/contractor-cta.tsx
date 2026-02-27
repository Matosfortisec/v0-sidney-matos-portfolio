"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, FileDown, Github, Linkedin, Shield, Lock } from "lucide-react";
import { useLang } from "@/lib/i18n";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.11, ease: "easeOut" },
  }),
};

const securityBadges = [
  { icon: Shield, label: "AES-256" },
  { icon: Lock, label: "TLS 1.3" },
  { icon: Shield, label: "Harvard Certified" },
];

export function ContractorCTA() {
  const { t } = useLang();

  return (
    <section
      id="contact"
      className="relative py-28 px-6 overflow-hidden"
      style={{ background: "oklch(0.10 0 0)" }}
    >
      {/* Top line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.75 0.19 195 / 0.45), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 50%, oklch(0.75 0.19 195 / 0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-xs font-mono tracking-widest uppercase"
          style={{
            background: "oklch(0.75 0.19 195 / 0.10)",
            border: "1px solid oklch(0.75 0.19 195 / 0.35)",
            color: "oklch(0.80 0.20 200)",
            boxShadow: "0 0 16px oklch(0.75 0.19 195 / 0.15)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "oklch(0.70 0.19 145)" }}
            aria-hidden="true"
          />
          06 — {t.cta.title}
        </motion.div>

        {/* Headline */}
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-bold tracking-tight text-balance leading-tight mb-5"
          style={{ color: "oklch(0.96 0 0)" }}
        >
          {t.cta.title}
        </motion.h2>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-pretty text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10"
          style={{ color: "oklch(0.52 0 0)" }}
        >
          {t.cta.sub}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10"
        >
          <a
            href="https://wa.me/244933026378"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 w-full sm:w-auto justify-center"
            style={{
              background: "oklch(0.80 0.20 200)",
              color: "oklch(0.10 0 0)",
              boxShadow: "0 0 24px oklch(0.75 0.19 195 / 0.35)",
            }}
          >
            <MessageCircle size={15} aria-hidden="true" />
            {t.cta.hire}
          </a>

          <a
            href="mailto:sidneymatos732@gmail.com"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 w-full sm:w-auto justify-center"
            style={{
              background: "oklch(0.13 0 0)",
              border: "1px solid oklch(0.28 0 0)",
              color: "oklch(0.72 0 0)",
            }}
          >
            <Mail size={15} aria-hidden="true" />
            {t.cta.audit}
          </a>

          <a
            href="/Resume_Sidney_Matos_AI_Engineer.pdf"
            download="Resume_Sidney_Matos_AI_Engineer.pdf"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 w-full sm:w-auto justify-center"
            style={{
              background: "oklch(0.13 0 0)",
              border: "1px solid oklch(0.28 0 0)",
              color: "oklch(0.72 0 0)",
            }}
          >
            <FileDown size={15} aria-hidden="true" />
            {t.cta.cv}
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3"
        >
          {[
            { icon: Github, href: "https://github.com/Matosfortisec", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/sidney-matos", label: "LinkedIn" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                background: "oklch(0.15 0 0)",
                border: "1px solid oklch(0.24 0 0)",
                color: "oklch(0.50 0 0)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.80 0.20 200 / 0.4)";
                (e.currentTarget as HTMLElement).style.color = "oklch(0.80 0.20 200)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.24 0 0)";
                (e.currentTarget as HTMLElement).style.color = "oklch(0.50 0 0)";
              }}
            >
              <Icon size={16} aria-hidden="true" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="mt-24 border-t pt-10" style={{ borderColor: "oklch(0.18 0 0)" }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + copyright */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-mono font-bold text-sm" style={{ color: "oklch(0.80 0.20 200)" }}>
              SM / sidney.matos
            </span>
            <p className="text-xs font-mono" style={{ color: "oklch(0.32 0 0)" }}>
              © {new Date().getFullYear()} Sidney Matos · {t.footer.rights}
            </p>
          </div>

          {/* Security badges */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {securityBadges.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono"
                style={{
                  background: "oklch(0.75 0.19 195 / 0.08)",
                  border: "1px solid oklch(0.75 0.19 195 / 0.20)",
                  color: "oklch(0.60 0.12 200)",
                }}
              >
                <Icon size={10} aria-hidden="true" />
                {label}
              </span>
            ))}
          </div>

          {/* Built with */}
          <p className="text-xs font-mono" style={{ color: "oklch(0.32 0 0)" }}>
            {t.footer.built}
          </p>
        </div>
      </footer>
    </section>
  );
}
