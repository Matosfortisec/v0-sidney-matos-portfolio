"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp, Building2, Bot, Globe, ArrowUpRight } from "lucide-react";

const VICTORIES = [
  {
    icon: Bot,
    company: "AI Prospecting Engine",
    role: "Lead AI Architect",
    period: "2024",
    badge: "+40% Conversion",
    badgeColor: "oklch(0.80 0.20 200)",
    highlights: [
      "Built fully autonomous AI prospecting engine with LLM-powered lead scoring.",
      "Achieved 40% conversion lift through intelligent personalization pipelines.",
      "Orchestrated multi-step agents with Vercel AI SDK and tool-calling APIs.",
      "Deployed on Edge with sub-200ms first response time.",
    ],
    tags: ["Vercel AI SDK", "Next.js", "Firebase", "LLM Orchestration"],
  },
  {
    icon: Building2,
    company: "ENDIAMA / ADPP",
    role: "Senior Full-Stack Engineer",
    period: "2023",
    badge: "Legacy Modernization",
    badgeColor: "oklch(0.72 0.18 140)",
    highlights: [
      "Modernized legacy enterprise systems with zero-trust security architecture.",
      "Implemented Harvard-standard encryption for all data pipelines.",
      "Reduced system downtime by 98% via fault-tolerant cloud migration.",
      "Delivered secure SDLC training across 3 engineering teams.",
    ],
    tags: ["Zero-Trust", "Node.js", "Cloud Functions", "Security Auditing"],
  },
  {
    icon: Globe,
    company: "Cross-Border SaaS Platform",
    role: "Full-Stack + AI Lead",
    period: "2023–2024",
    badge: "3 Countries",
    badgeColor: "oklch(0.75 0.16 230)",
    highlights: [
      "Architected and shipped a multi-tenant SaaS across Angola, Portugal, and Brazil.",
      "Built real-time Firebase pipelines serving 10k+ concurrent users.",
      "Integrated AI-assisted onboarding flow reducing time-to-value by 60%.",
      "Maintained 99.9% uptime across multi-region deployments.",
    ],
    tags: ["Firebase", "Multi-tenant", "Next.js", "TypeScript"],
  },
];

export function WorkVictories() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-20 px-4" id="projects">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div
          className={`mb-12 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-mono tracking-widest uppercase"
            style={{
              background: "oklch(0.75 0.19 195 / 0.10)",
              border: "1px solid oklch(0.75 0.19 195 / 0.3)",
              color: "oklch(0.80 0.20 200)",
            }}
          >
            <TrendingUp className="w-3 h-3" /> High-Impact Achievements
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance" style={{ color: "oklch(0.96 0 0)" }}>
            Results, not{" "}
            <span style={{ color: "oklch(0.80 0.20 200)" }}>responsibilities.</span>
          </h2>
          <p className="mt-3 text-base" style={{ color: "oklch(0.55 0 0)" }}>
            Every engagement measured by concrete, business-level outcomes.
          </p>
        </div>

        {/* Victories */}
        <div className="space-y-6">
          {VICTORIES.map(({ icon: Icon, company, role, period, badge, badgeColor, highlights, tags }, i) => (
            <div
              key={company}
              className="relative group p-6 sm:p-8 rounded-2xl border transition-all duration-500 hover:border-[oklch(0.75_0.19_195_/_0.3)] hover:shadow-[0_0_20px_oklch(0.75_0.19_195_/_0.06)]"
              style={{
                background: "oklch(0.13 0 0)",
                borderColor: "oklch(0.22 0 0)",
                transitionDelay: `${i * 100}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
              }}
            >
              {/* Top row */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${badgeColor}18`,
                      border: `1px solid ${badgeColor}30`,
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: badgeColor }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold" style={{ color: "oklch(0.92 0 0)" }}>
                      {company}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-sm" style={{ color: "oklch(0.52 0 0)" }}>{role}</span>
                      <span style={{ color: "oklch(0.30 0 0)" }}>·</span>
                      <span className="text-sm font-mono" style={{ color: "oklch(0.42 0 0)" }}>{period}</span>
                    </div>
                  </div>
                </div>
                <span
                  className="self-start px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: `${badgeColor}15`,
                    border: `1px solid ${badgeColor}35`,
                    color: badgeColor,
                  }}
                >
                  {badge}
                </span>
              </div>

              {/* Highlights */}
              <ul className="space-y-2.5 mb-6">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <ArrowUpRight
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: "oklch(0.80 0.20 200)" }}
                    />
                    <span className="text-sm leading-relaxed" style={{ color: "oklch(0.65 0 0)" }}>
                      {h}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-xs font-mono"
                    style={{
                      background: "oklch(0.17 0 0)",
                      border: "1px solid oklch(0.24 0 0)",
                      color: "oklch(0.55 0 0)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
