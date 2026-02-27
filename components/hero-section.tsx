"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, MessageCircle, Mail, Download, MapPin } from "lucide-react";
import { useLang } from "@/lib/i18n";

function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const spacing = 36;
    let frame = 0;
    let animRef: number;

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const wave = Math.sin((c + r * 0.6 + frame * 0.018) * 0.5) * 0.5 + 0.5;
          const alpha = 0.03 + wave * 0.09;
          ctx.beginPath();
          ctx.arc(c * spacing, r * spacing, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `oklch(0.75 0.19 195 / ${alpha})`;
          ctx.fill();
        }
      }
      frame++;
      animRef = requestAnimationFrame(draw);
    };

    animRef = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animRef);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.11, ease: "easeOut" },
  }),
};

export function HeroSection() {
  const { t } = useLang();

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-20"
      style={{ background: "oklch(0.10 0 0)" }}
    >
      <DotGrid />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.75 0.19 195 / 0.07) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

        {/* ── LEFT: text content ── */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-6 flex-1">
          {/* HarvardX badge */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold tracking-widest uppercase"
            style={{
              background: "oklch(0.75 0.19 195 / 0.10)",
              border: "1px solid oklch(0.75 0.19 195 / 0.30)",
              color: "oklch(0.80 0.20 200)",
              boxShadow: "0 0 18px oklch(0.75 0.19 195 / 0.18)",
            }}
          >
            <Shield size={12} aria-hidden="true" />
            {t.hero.badge}
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-balance text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight"
            style={{ color: "oklch(0.95 0 0)" }}
          >
            {t.hero.headline1}
            <br />
            <span
              style={{
                color: "oklch(0.80 0.20 200)",
                textShadow: "0 0 40px oklch(0.75 0.19 195 / 0.4)",
              }}
            >
              {t.hero.headline2}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-pretty text-base sm:text-lg max-w-xl leading-relaxed"
            style={{ color: "oklch(0.52 0 0)" }}
          >
            {t.hero.sub}
          </motion.p>

          {/* Availability indicator */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex items-center gap-2 text-xs font-mono"
            style={{ color: "oklch(0.50 0 0)" }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "oklch(0.70 0.19 145)", boxShadow: "0 0 6px oklch(0.70 0.19 145 / 0.6)" }}
              aria-hidden="true"
            />
            <MapPin size={12} aria-hidden="true" />
            {t.hero.available}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex flex-col sm:flex-row items-center lg:items-start gap-3 mt-1"
          >
            <a
              href="https://wa.me/244933026378"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={{
                background: "oklch(0.80 0.20 200)",
                color: "oklch(0.10 0 0)",
                boxShadow: "0 0 24px oklch(0.75 0.19 195 / 0.35)",
              }}
            >
              <MessageCircle size={15} aria-hidden="true" />
              {t.hero.cta_hire}
            </a>

            <a
              href="mailto:sidneymatos732@gmail.com"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={{
                border: "1px solid oklch(0.28 0 0)",
                color: "oklch(0.72 0 0)",
                background: "oklch(0.13 0 0)",
              }}
            >
              <Mail size={15} aria-hidden="true" />
              {t.hero.cta_audit}
            </a>

            <a
              href="/Resume_Sidney_Matos_AI_Engineer.pdf"
              download="Resume_Sidney_Matos_AI_Engineer.pdf"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={{
                border: "1px solid oklch(0.28 0 0)",
                color: "oklch(0.72 0 0)",
                background: "oklch(0.13 0 0)",
              }}
            >
              <Download size={15} aria-hidden="true" />
              {t.hero.cta_cv}
            </a>
          </motion.div>

          {/* Tech stack pills */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mt-2"
          >
            {["Next.js 15", "TypeScript", "Supabase", "Vercel AI SDK", "Python", "Vercel"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-mono tracking-wide"
                style={{
                  background: "oklch(0.15 0 0)",
                  border: "1px solid oklch(0.22 0 0)",
                  color: "oklch(0.50 0 0)",
                }}
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT: photo ── */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="relative flex-shrink-0 w-52 h-60 sm:w-60 sm:h-72 lg:w-72 lg:h-80"
        >
          {/* Glow ring behind image */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              boxShadow: "0 0 60px oklch(0.75 0.19 195 / 0.20), 0 0 0 1px oklch(0.75 0.19 195 / 0.15)",
            }}
            aria-hidden="true"
          />
          {/* Electric border accent top-left */}
          <div
            className="absolute -top-px -left-px w-16 h-16 rounded-tl-2xl pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.80 0.20 200 / 0.5) 0%, transparent 60%)",
            }}
            aria-hidden="true"
          />
          {/* Electric border accent bottom-right */}
          <div
            className="absolute -bottom-px -right-px w-16 h-16 rounded-br-2xl pointer-events-none"
            style={{
              background:
                "linear-gradient(315deg, oklch(0.80 0.20 200 / 0.5) 0%, transparent 60%)",
            }}
            aria-hidden="true"
          />

          <Image
            src="/images/sidney-matos.jpg"
            alt="Sidney Matos — Senior AI & Full-Stack Engineer"
            fill
            priority
            className="rounded-2xl object-cover object-top"
            sizes="(max-width: 640px) 208px, (max-width: 1024px) 240px, 288px"
          />
        </motion.div>

      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <div
          className="w-px h-8 animate-pulse"
          style={{ background: "linear-gradient(to bottom, oklch(0.75 0.19 195 / 0.4), transparent)" }}
          aria-hidden="true"
        />
        <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "oklch(0.35 0 0)" }}>
          scroll
        </span>
      </div>
    </section>
  );
}
