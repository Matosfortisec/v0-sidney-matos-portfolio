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
  {
    icon: Shield,
    titleKey: "harvard" as const,
    subKey: "harvard_sub" as const,
    accent: "oklch(0.80 0.20 200)",
  },
  {
    icon: Star,
    titleKey: "upwork" as const,
    subKey: "upwork_sub" as const,
    accent: "oklch(0.75 0.18 85)",
  },
  {
    icon: Code2,
    titleKey: "stack" as const,
    subKey: "stack_sub" as const,
    accent: "oklch(0.72 0.17 145)",
  },
  {
    icon: Lock,
    titleKey: "security" as const,
    subKey: "security_sub" as const,
    accent: "oklch(0.70 0.19 25)",
  },
];

export function TrustBanner() {
  const { t } = useLang();

  return (
    <section
      id="about-trust"
      className="py-16 px-6"
      style={{ background: "oklch(0.10 0 0)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section divider label */}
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
            style={{ color: "oklch(0.45 0 0)" }}
          >
            {t.trust.title}
          </span>
          <div className="h-px flex-1" style={{ background: "oklch(0.22 0 0)" }} />
        </motion.div>

        {/* 4-column credential cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
                whileHover={{ scale: 1.02 }}
                className="relative flex flex-col gap-3 p-6 rounded-2xl overflow-hidden group cursor-default transition-all duration-300"
                style={{
                  background: "oklch(0.13 0 0)",
                  border: "1px solid oklch(0.20 0 0)",
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 20% 20%, ${card.accent}14, transparent 60%)`,
                  }}
                  aria-hidden="true"
                />

                {/* Icon badge */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${card.accent}18`,
                    border: `1px solid ${card.accent}30`,
                  }}
                >
                  <Icon size={18} style={{ color: card.accent }} aria-hidden="true" />
                </div>

                {/* Text */}
                <div>
                  <p className="text-sm font-semibold" style={{ color: "oklch(0.88 0 0)" }}>
                    {t.trust[card.titleKey]}
                  </p>
                  <p className="text-xs mt-0.5 font-mono" style={{ color: "oklch(0.48 0 0)" }}>
                    {t.trust[card.subKey]}
                  </p>
                </div>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${card.accent}60, transparent)`,
                  }}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
