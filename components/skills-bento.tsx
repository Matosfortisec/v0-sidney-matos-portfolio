"use client";

import { useEffect, useRef, useState } from "react";
import {
  Code2, Brain, Database, ShieldCheck,
  Layers, Cpu, Cloud, Lock,
  Zap, GitBranch, Terminal, Globe,
} from "lucide-react";

const SKILLS = [
  {
    category: "Frontend",
    icon: Code2,
    color: "oklch(0.80 0.20 200)",
    bgAccent: "oklch(0.75 0.19 195 / 0.08)",
    items: ["Next.js App Router", "TypeScript", "Shadcn/ui", "Tailwind CSS", "Framer Motion", "React 19"],
    span: "lg:col-span-2",
    description: "Pixel-perfect UIs built with the latest React and Next.js patterns.",
  },
  {
    category: "AI Engineering",
    icon: Brain,
    color: "oklch(0.78 0.18 160)",
    bgAccent: "oklch(0.75 0.18 160 / 0.08)",
    items: ["Prompt Engineering", "Vercel AI SDK", "LLM Orchestration", "Autonomous Agents", "RAG Pipelines"],
    span: "lg:col-span-1",
    description: "Building AI systems that act, not just answer.",
  },
  {
    category: "Backend & Cloud",
    icon: Database,
    color: "oklch(0.75 0.16 230)",
    bgAccent: "oklch(0.70 0.16 230 / 0.08)",
    items: ["Firebase", "Node.js", "Cloud Functions", "REST & GraphQL", "Supabase"],
    span: "lg:col-span-1",
    description: "Scalable, real-time cloud infrastructure from day one.",
  },
  {
    category: "Security",
    icon: ShieldCheck,
    color: "oklch(0.72 0.18 140)",
    bgAccent: "oklch(0.70 0.18 140 / 0.08)",
    items: ["Zero-Trust Architecture", "Encryption (AES / TLS)", "Secure SDLC", "OWASP Standards", "Harvard Standards"],
    span: "lg:col-span-2",
    description: "Security isn't an afterthought — it's a founding principle.",
  },
];

const STATS = [
  { icon: Zap, value: "40%", label: "Conversion Lift" },
  { icon: Globe, value: "3+", label: "Countries Deployed" },
  { icon: GitBranch, value: "50k+", label: "Lines Shipped" },
  { icon: Terminal, value: "5+", label: "Years Experience" },
];

export function SkillsBento() {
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
    <section ref={ref} className="py-20 px-4" id="skills">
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
            <Layers className="w-3 h-3" /> Tech Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance" style={{ color: "oklch(0.96 0 0)" }}>
            Full-spectrum engineering.{" "}
            <span style={{ color: "oklch(0.80 0.20 200)" }}>End to end.</span>
          </h2>
        </div>

        {/* Stats row */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          {STATS.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center py-5 rounded-xl border"
              style={{
                background: "oklch(0.13 0 0)",
                borderColor: "oklch(0.22 0 0)",
              }}
            >
              <Icon className="w-4 h-4 mb-2" style={{ color: "oklch(0.80 0.20 200)" }} />
              <span className="text-2xl font-bold" style={{ color: "oklch(0.80 0.20 200)" }}>{value}</span>
              <span className="text-xs mt-0.5" style={{ color: "oklch(0.52 0 0)" }}>{label}</span>
            </div>
          ))}
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map(({ category, icon: Icon, color, bgAccent, items, span, description }, i) => (
            <div
              key={category}
              className={`relative p-6 rounded-2xl border group cursor-default transition-all duration-500 hover:border-[oklch(0.75_0.19_195_/_0.3)] hover:shadow-[0_0_20px_oklch(0.75_0.19_195_/_0.08)] ${span}`}
              style={{
                background: "oklch(0.13 0 0)",
                borderColor: "oklch(0.22 0 0)",
                transitionDelay: `${i * 80}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
              }}
            >
              {/* Accent glow top-left */}
              <div
                className="absolute top-0 left-0 w-24 h-24 rounded-2xl pointer-events-none opacity-40"
                style={{ background: `radial-gradient(circle at 0% 0%, ${bgAccent} 0%, transparent 70%)` }}
                aria-hidden="true"
              />

              {/* Category header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: bgAccent, border: `1px solid ${color}33` }}
                >
                  <Icon className="w-4.5 h-4.5" style={{ color }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: "oklch(0.90 0 0)" }}>
                    {category}
                  </h3>
                  <p className="text-xs" style={{ color: "oklch(0.45 0 0)" }}>{description}</p>
                </div>
              </div>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-md text-xs font-mono"
                    style={{
                      background: "oklch(0.17 0 0)",
                      border: "1px solid oklch(0.25 0 0)",
                      color: "oklch(0.70 0 0)",
                    }}
                  >
                    {skill}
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
