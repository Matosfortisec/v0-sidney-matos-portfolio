"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  MessageCircle, Mail, FileDown, Sparkles, ArrowUpRight,
  Github, Linkedin, Twitter,
} from "lucide-react";

export function ContractorCTA() {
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
    <section ref={ref} className="relative py-24 px-4 overflow-hidden">
      {/* Top line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.75 0.19 195 / 0.4), transparent)" }}
        aria-hidden="true"
      />

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, oklch(0.75 0.19 195 / 0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs font-mono tracking-widest uppercase transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
          style={{
            background: "oklch(0.75 0.19 195 / 0.10)",
            border: "1px solid oklch(0.75 0.19 195 / 0.35)",
            color: "oklch(0.80 0.20 200)",
            boxShadow: "0 0 16px oklch(0.75 0.19 195 / 0.15)",
          }}
        >
          <Sparkles className="w-3 h-3" /> Available for Elite Contracts
        </div>

        {/* Headline */}
        <h2
          className={`text-4xl sm:text-5xl font-bold tracking-tight text-balance leading-tight mb-6 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ color: "oklch(0.96 0 0)" }}
        >
          Need an Elite{" "}
          <span
            style={{
              color: "oklch(0.80 0.20 200)",
              textShadow: "0 0 30px oklch(0.75 0.19 195 / 0.4)",
            }}
          >
            AI Partner?
          </span>
        </h2>

        <p
          className={`text-lg max-w-xl mx-auto leading-relaxed mb-10 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          style={{ color: "oklch(0.55 0 0)" }}
        >
          Let's discuss your next milestone. I bring Harvard-grade security thinking, autonomous AI engineering, and a track record of measurable business results.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <a
            href="https://wa.me/+244900000000"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              className="group px-8 py-6 text-base font-semibold rounded-xl w-full sm:w-auto"
              style={{
                background: "oklch(0.80 0.20 200)",
                color: "oklch(0.08 0 0)",
                boxShadow: "0 0 24px oklch(0.75 0.19 195 / 0.35)",
              }}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact via WhatsApp
              <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Button>
          </a>

          <a href="mailto:sidney@example.com">
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-base font-semibold rounded-xl w-full sm:w-auto"
              style={{
                background: "oklch(0.13 0 0)",
                borderColor: "oklch(0.75 0.19 195 / 0.4)",
                color: "oklch(0.80 0.20 200)",
              }}
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </Button>
          </a>

          <a href="/resume.pdf" download>
            <Button
              size="lg"
              variant="ghost"
              className="px-8 py-6 text-base font-semibold rounded-xl w-full sm:w-auto"
              style={{
                background: "oklch(0.16 0 0)",
                borderColor: "oklch(0.26 0 0)",
                color: "oklch(0.65 0 0)",
                border: "1px solid oklch(0.26 0 0)",
              }}
            >
              <FileDown className="w-4 h-4 mr-2" />
              Download PDF Resume
            </Button>
          </a>
        </div>

        {/* Social Links */}
        <div
          className={`flex items-center justify-center gap-4 transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          {[
            { icon: Github, href: "https://github.com", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
            { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-lg flex items-center justify-center border transition-all hover:border-[oklch(0.75_0.19_195_/_0.4)] hover:text-[oklch(0.80_0.20_200)]"
              style={{
                background: "oklch(0.15 0 0)",
                borderColor: "oklch(0.24 0 0)",
                color: "oklch(0.50 0 0)",
              }}
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 text-center">
        <p className="text-xs font-mono" style={{ color: "oklch(0.32 0 0)" }}>
          © 2025 Sidney Matos · Built with Next.js, Tailwind CSS & Vercel AI SDK
        </p>
      </div>
    </section>
  );
}
