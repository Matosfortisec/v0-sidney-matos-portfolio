"use client";

import { motion } from "framer-motion";
import { ExternalLink, Building2, Pill, BarChart3, Package, TrendingUp, Globe, Lock } from "lucide-react";
import { useLang } from "@/lib/i18n";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

export function ProjectsGrid() {
  const { t } = useLang();

  const projects = [
    {
      icon: Building2,
      nameKey: "endiama_name" as const,
      descKey: "endiama_desc" as const,
      href: "https://endiama.co.ao",
      tags: ["Enterprise", "Security", "Angola"],
      accent: "oklch(0.80 0.20 200)",
    },
    {
      icon: Pill,
      nameKey: "farma_name" as const,
      descKey: "farma_desc" as const,
      href: "https://v0-farmacia-rw.vercel.app",
      tags: ["AI", "Geolocation", "Health"],
      accent: "oklch(0.72 0.17 145)",
    },
    {
      icon: BarChart3,
      nameKey: "nozai_finance_name" as const,
      descKey: "nozai_finance_desc" as const,
      href: "https://v0-finance-item-adjustment.vercel.app",
      tags: ["Finance", "AI", "Accounting"],
      accent: "oklch(0.75 0.18 85)",
    },
    {
      icon: Package,
      nameKey: "nozai_erp_name" as const,
      descKey: "nozai_erp_desc" as const,
      href: "https://v0-nozai-ao-ab.vercel.app",
      tags: ["ERP", "Management", "Next.js"],
      accent: "oklch(0.73 0.17 260)",
    },
    {
      icon: TrendingUp,
      nameKey: "profit_name" as const,
      descKey: "profit_desc" as const,
      href: "https://www.linkedin.com/in/sidneymatos732",
      tags: ["Analytics", "Sellerboard", "Global"],
      accent: "oklch(0.70 0.19 25)",
    },
    {
      icon: Globe,
      nameKey: "upwork_name" as const,
      descKey: "upwork_desc" as const,
      href: "https://www.upwork.com",
      tags: ["Freelance", "Verified", "Global"],
      accent: "oklch(0.72 0.16 60)",
    },
    {
      icon: Lock,
      nameKey: "aes_name" as const,
      descKey: "aes_desc" as const,
      href: "https://v0-landing-page-sidney-matos.vercel.app/",
      tags: ["Security", "AI Architecture", "Enterprise"],
      accent: "oklch(0.80 0.20 120)",
      featured: true,
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 px-6"
      style={{ background: "oklch(0.115 0 0)" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p
            className="text-xs font-mono font-semibold tracking-widest uppercase mb-3"
            style={{ color: "oklch(0.80 0.20 200)" }}
          >
            03 — {t.projects.title}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-balance"
            style={{ color: "oklch(0.95 0 0)" }}
          >
            {t.projects.title}
          </h2>
          <p className="mt-3 text-sm max-w-lg leading-relaxed" style={{ color: "oklch(0.50 0 0)" }}>
            {t.projects.sub}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => {
            const Icon = project.icon;
            const isExternal = project.href !== "#";
            const isFeatured = "featured" in project && project.featured;
            return (
              <motion.div
                key={project.nameKey}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className={`relative flex flex-col gap-4 p-6 rounded-2xl overflow-hidden group transition-all duration-300 ${isFeatured ? "sm:col-span-2 lg:col-span-1" : ""}`}
                style={{
                  background: isFeatured ? "oklch(0.14 0.05 120 / 0.5)" : "oklch(0.13 0 0)",
                  border: isFeatured ? "1.5px solid oklch(0.80 0.20 120 / 0.5)" : "1px solid oklch(0.20 0 0)",
                  boxShadow: isFeatured ? "0 0 32px oklch(0.80 0.20 120 / 0.15)" : "none",
                }}
                whileHover={{ y: -4, borderColor: `${project.accent}50` }}
              >
                {/* bg glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 10% 10%, ${project.accent}10, transparent 60%)`,
                  }}
                  aria-hidden="true"
                />

                {/* Featured badge */}
                {isFeatured && (
                  <div
                    className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-mono font-semibold tracking-widest"
                    style={{
                      background: `${project.accent}25`,
                      border: `1px solid ${project.accent}50`,
                      color: project.accent,
                    }}
                  >
                    FEATURED
                  </div>
                )}

                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${project.accent}18`,
                    border: `1px solid ${project.accent}35`,
                  }}
                >
                  <Icon size={20} style={{ color: project.accent }} aria-hidden="true" />
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col gap-2">
                  <h3 className="text-sm font-semibold" style={{ color: "oklch(0.90 0 0)" }}>
                    {t.projects[project.nameKey]}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: "oklch(0.48 0 0)" }}>
                    {t.projects[project.descKey]}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-xs font-mono"
                      style={{
                        background: "oklch(0.17 0 0)",
                        border: "1px solid oklch(0.23 0 0)",
                        color: "oklch(0.50 0 0)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Visit link */}
                {isExternal && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors duration-200 mt-1"
                    style={{ color: project.accent }}
                  >
                    {t.projects.visit}
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${project.accent}70, transparent)`,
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
