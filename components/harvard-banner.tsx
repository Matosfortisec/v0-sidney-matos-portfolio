"use client";

import { motion } from "framer-motion";
import { Shield, Star, Code2, Lock } from "lucide-react";
import { useLang } from "@/lib/i18n";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

const cards = [
  { icon: Shield, titleKey: "harvard" as const, subKey: "harvard_sub" as const, accent: "oklch(0.80 0.20 200)" },
  { icon: Star,   titleKey: "upwork" as const,  subKey: "upwork_sub" as const,  accent: "oklch(0.75 0.18 85)"  },
  { icon: Code2,  titleKey: "stack" as const,   subKey: "stack_sub" as const,   accent: "oklch(0.72 0.17 145)" },
  { icon: Lock,   titleKey: "security" as const,subKey: "security_sub" as const,accent: "oklch(0.70 0.19 25)"  },
];

export function HarvardBanner() {
  const { t } = useLang();

  return (
    <section
      id="trust"
      className="relative py-20 px-6 overflow-hidden"
      style={{ background: "oklch(0.115 0 0)" }}
    >
      {/* Accent lines */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.75 0.19 195 / 0.35), transparent)" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.75 0.19 195 / 0.35), transparent)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="h-px flex-1" style={{ background: "oklch(0.22 0 0)" }} />
          <span
            className="text-xs font-mono font-semibold tracking-widest uppercase px-4"
            style={{ color: "oklch(0.40 0 0)" }}
          >
            01 — {t.trust.title}
          </span>
          <div className="h-px flex-1" style={{ background: "oklch(0.22 0 0)" }} />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.titleKey}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="relative flex flex-col gap-3 p-6 rounded-2xl overflow-hidden group cursor-default"
                style={{
                  background: "oklch(0.13 0 0)",
                  border: "1px solid oklch(0.20 0 0)",
                  transition: "border-color 0.3s",
                }}
                whileHover={{ borderColor: `${card.accent}40`, scale: 1.02 }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 15% 15%, ${card.accent}12, transparent 60%)`,
                  }}
                  aria-hidden="true"
                />
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${card.accent}18`,
                    border: `1px solid ${card.accent}32`,
                  }}
                >
                  <Icon size={18} style={{ color: card.accent }} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "oklch(0.88 0 0)" }}>
                    {t.trust[card.titleKey]}
                  </p>
                  <p className="text-xs mt-0.5 font-mono" style={{ color: "oklch(0.45 0 0)" }}>
                    {t.trust[card.subKey]}
                  </p>
                </div>
                <div
                  className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${card.accent}65, transparent)` }}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Harvard credential strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 py-5 px-8 rounded-2xl"
          style={{
            background: "oklch(0.75 0.19 195 / 0.06)",
            border: "1px solid oklch(0.75 0.19 195 / 0.22)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl font-mono flex-shrink-0"
              style={{
                background: "oklch(0.75 0.19 195 / 0.15)",
                border: "2px solid oklch(0.75 0.19 195 / 0.45)",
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
              <p className="text-xs font-mono" style={{ color: "oklch(0.48 0 0)" }}>
                Certificate of Completion · Verified
              </p>
            </div>
          </div>
          <div
            className="hidden sm:block w-px h-10 flex-shrink-0"
            style={{ background: "oklch(0.75 0.19 195 / 0.20)" }}
            aria-hidden="true"
          />
          <p className="text-xs font-mono text-center sm:text-left leading-relaxed" style={{ color: "oklch(0.48 0 0)" }}>
            One of the world's most rigorous computer science programs,
            <br className="hidden sm:block" />
            trusted by 4M+ learners globally.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
