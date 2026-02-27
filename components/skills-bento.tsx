"use client";

import { motion } from "framer-motion";
import { Brain, Layout, Server, Lock, Cloud, Zap, Globe, GitBranch, Terminal } from "lucide-react";
import { useLang } from "@/lib/i18n";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

const skillGroups = [
  {
    icon: Brain,
    labelKey: "ai" as const,
    accent: "oklch(0.80 0.20 200)",
    tags: ["LangChain", "OpenAI SDK", "Vercel AI SDK", "RAG", "Agents", "Embeddings", "Python"],
    stat: "40%",
    statSub: "avg. delivery uplift",
  },
  {
    icon: Layout,
    labelKey: "frontend" as const,
    accent: "oklch(0.72 0.17 145)",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Framer Motion", "Radix UI"],
    stat: "6+",
    statSub: "years",
  },
  {
    icon: Server,
    labelKey: "backend" as const,
    accent: "oklch(0.75 0.18 85)",
    tags: ["Node.js", "Supabase", "PostgreSQL", "REST", "tRPC", "Prisma", "Redis"],
    stat: "50+",
    statSub: "APIs shipped",
  },
  {
    icon: Lock,
    labelKey: "security" as const,
    accent: "oklch(0.70 0.19 25)",
    tags: ["AES-256", "TLS 1.3", "OAuth 2.0", "JWT", "RLS", "Pen Testing", "HarvardX CS50"],
    stat: "99.9%",
    statSub: "uptime SLA",
  },
  {
    icon: Cloud,
    labelKey: "cloud" as const,
    accent: "oklch(0.73 0.17 260)",
    tags: ["Vercel", "AWS", "GitHub Actions", "Docker", "CI/CD", "Edge Functions"],
    stat: "20+",
    statSub: "prod deployments",
  },
];

const statsRow = [
  { icon: Terminal, value: "5+", labelKey: "years" as const },
  { icon: GitBranch, value: "30+", labelKey: "projects_built" as const },
  { icon: Globe, value: "99.9%", labelKey: "uptime" as const },
  { icon: Zap, value: "40%", labelKey: "faster" as const },
];

export function SkillsBento() {
  const { t } = useLang();

  return (
    <section id="skills" className="py-24 px-6" style={{ background: "oklch(0.10 0 0)" }}>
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
            02 — {t.skills.title}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-balance"
            style={{ color: "oklch(0.95 0 0)" }}
          >
            {t.skills.title}
          </h2>
          <p className="mt-3 text-sm max-w-lg leading-relaxed" style={{ color: "oklch(0.50 0 0)" }}>
            {t.skills.sub}
          </p>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
        >
          {statsRow.map(({ icon: Icon, value, labelKey }, i) => (
            <motion.div
              key={labelKey}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center gap-1.5 p-5 rounded-2xl text-center"
              style={{
                background: "oklch(0.13 0 0)",
                border: "1px solid oklch(0.20 0 0)",
              }}
            >
              <Icon size={15} style={{ color: "oklch(0.80 0.20 200)" }} aria-hidden="true" />
              <span className="text-2xl font-bold font-mono" style={{ color: "oklch(0.80 0.20 200)" }}>
                {value}
              </span>
              <span className="text-xs" style={{ color: "oklch(0.45 0 0)" }}>
                {t.skills[labelKey]}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {skillGroups.map((group, i) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.labelKey}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="relative flex flex-col gap-5 p-6 rounded-2xl overflow-hidden group cursor-default transition-colors duration-300"
                style={{
                  background: "oklch(0.13 0 0)",
                  border: "1px solid oklch(0.20 0 0)",
                }}
                whileHover={{ borderColor: `${group.accent}45` }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 0% 0%, ${group.accent}10, transparent 55%)`,
                  }}
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: `${group.accent}18`,
                      border: `1px solid ${group.accent}35`,
                    }}
                  >
                    <Icon size={18} style={{ color: group.accent }} aria-hidden="true" />
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold font-mono" style={{ color: group.accent }}>
                      {group.stat}
                    </p>
                    <p className="text-xs" style={{ color: "oklch(0.42 0 0)" }}>
                      {group.statSub}
                    </p>
                  </div>
                </div>

                <p className="text-sm font-semibold" style={{ color: "oklch(0.88 0 0)" }}>
                  {t.skills[group.labelKey]}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-xs font-mono"
                      style={{
                        background: "oklch(0.17 0 0)",
                        border: "1px solid oklch(0.23 0 0)",
                        color: "oklch(0.52 0 0)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${group.accent}70, transparent)`,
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
