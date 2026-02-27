"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useLang } from "@/lib/i18n";

const testimonials = [
  {
    quote_en: "Sidney delivers software that is both fast and incredibly secure.",
    quote_pt: "Sidney entrega software que é simultaneamente rápido e incrivelmente seguro.",
    author: "Project Manager",
    company: "Enterprise Client",
  },
  {
    quote_en: "The best AI integration specialist we've worked with.",
    quote_pt: "O melhor especialista em integração IA com quem já trabalhámos.",
    author: "Tech Lead",
    company: "SaaS Startup",
  },
  {
    quote_en: "Harvard-grade quality is evident in his code.",
    quote_pt: "A qualidade de nível Harvard é evidente no seu código.",
    author: "Senior Auditor",
    company: "Financial Institution",
  },
  {
    quote_en: "Transformed our infrastructure with zero downtime and full security compliance.",
    quote_pt: "Transformou a nossa infraestrutura sem downtime e com total conformidade de segurança.",
    author: "CTO",
    company: "Angolan Enterprise",
  },
  {
    quote_en: "Sidney's autonomous AI agents increased our conversion rate by 40%.",
    quote_pt: "Os agentes IA autónomos do Sidney aumentaram a nossa taxa de conversão em 40%.",
    author: "Growth Lead",
    company: "E-commerce Platform",
  },
  {
    quote_en: "Rare combination of deep AI knowledge and enterprise security expertise.",
    quote_pt: "Combinação rara de conhecimento profundo em IA e expertise em segurança enterprise.",
    author: "Engineering Director",
    company: "Global Client",
  },
];

function TestimonialCard({
  quote,
  author,
  company,
}: {
  quote: string;
  author: string;
  company: string;
}) {
  return (
    <div
      className="flex-shrink-0 w-72 sm:w-80 flex flex-col gap-4 p-6 rounded-2xl mx-3"
      style={{
        background: "oklch(0.13 0 0)",
        border: "1px solid oklch(0.21 0 0)",
      }}
    >
      <Quote size={18} style={{ color: "oklch(0.80 0.20 200)", opacity: 0.6 }} aria-hidden="true" />
      <p className="text-sm leading-relaxed flex-1" style={{ color: "oklch(0.68 0 0)" }}>
        {quote}
      </p>
      <div className="flex items-center gap-3 pt-1 border-t" style={{ borderColor: "oklch(0.20 0 0)" }}>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono flex-shrink-0"
          style={{
            background: "oklch(0.75 0.19 195 / 0.15)",
            border: "1px solid oklch(0.75 0.19 195 / 0.30)",
            color: "oklch(0.80 0.20 200)",
          }}
        >
          {author[0]}
        </div>
        <div>
          <p className="text-xs font-semibold" style={{ color: "oklch(0.80 0 0)" }}>
            {author}
          </p>
          <p className="text-xs font-mono" style={{ color: "oklch(0.42 0 0)" }}>
            {company}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsMarquee() {
  const { lang, t } = useLang();

  const items = [...testimonials, ...testimonials]; // duplicate for seamless loop

  return (
    <section
      className="py-24 overflow-hidden"
      style={{ background: "oklch(0.10 0 0)" }}
    >
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p
            className="text-xs font-mono font-semibold tracking-widest uppercase mb-3"
            style={{ color: "oklch(0.80 0.20 200)" }}
          >
            05 — {t.testimonials.title}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-balance"
            style={{ color: "oklch(0.95 0 0)" }}
          >
            {t.testimonials.title}
          </h2>
        </motion.div>
      </div>

      {/* Fade masks */}
      <div className="relative">
        <div
          className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to right, oklch(0.10 0 0), transparent)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to left, oklch(0.10 0 0), transparent)",
          }}
          aria-hidden="true"
        />

        {/* Row 1 — left to right */}
        <motion.div
          className="flex mb-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          aria-label="Testimonials"
        >
          {items.map((t, i) => (
            <TestimonialCard
              key={i}
              quote={lang === "pt" ? t.quote_pt : t.quote_en}
              author={t.author}
              company={t.company}
            />
          ))}
        </motion.div>

        {/* Row 2 — right to left */}
        <motion.div
          className="flex"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          aria-hidden="true"
        >
          {[...items].reverse().map((t, i) => (
            <TestimonialCard
              key={i}
              quote={lang === "pt" ? t.quote_pt : t.quote_en}
              author={t.author}
              company={t.company}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
