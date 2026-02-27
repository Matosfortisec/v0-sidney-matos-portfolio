"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, MessageSquare, FolderOpen, Shield, Zap } from "lucide-react";

export function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Particle grid animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const COLS = 20;
    const ROWS = 12;
    const dots: { x: number; y: number; alpha: number; speed: number }[] = [];

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        dots.push({
          x: (c / (COLS - 1)) * w,
          y: (r / (ROWS - 1)) * h,
          alpha: Math.random() * 0.4 + 0.05,
          speed: Math.random() * 0.005 + 0.002,
        });
      }
    }

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, w, h);
      const t = Date.now() / 1000;
      dots.forEach((d, i) => {
        const pulse = Math.sin(t * d.speed * 100 + i * 0.3) * 0.5 + 0.5;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `oklch(0.80 0.20 200 / ${d.alpha * pulse})`;
        ctx.fill();
      });
      animationId = requestAnimationFrame(draw);
    }

    draw();

    const handleResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Dot-grid canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
        aria-hidden="true"
      />

      {/* Radial glow behind content */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 60%, oklch(0.75 0.19 195 / 0.07) 0%, transparent 70%)",
        }}
      />

      {/* Harvard badge — top accent */}
      <div
        className={`flex items-center gap-2 mb-8 transition-all duration-700 ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        <div
          className="relative flex items-center gap-2 px-4 py-2 rounded-full border"
          style={{
            background: "oklch(0.13 0 0)",
            borderColor: "oklch(0.75 0.19 195 / 0.35)",
            boxShadow: "0 0 16px oklch(0.75 0.19 195 / 0.20)",
          }}
        >
          <div className="w-2 h-2 rounded-full bg-[oklch(0.80_0.20_200)] animate-pulse" />
          <span className="text-xs font-mono tracking-widest uppercase text-[oklch(0.80_0.20_200)]">
            HarvardX Certified · CS50 Cybersecurity
          </span>
          <Shield className="w-3.5 h-3.5 text-[oklch(0.80_0.20_200)]" />
        </div>
      </div>

      {/* Main headline */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h1
          className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight mb-6 transition-all duration-700 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ color: "oklch(0.96 0 0)" }}
        >
          Engineering the Future of{" "}
          <span
            className="relative inline-block"
            style={{
              color: "oklch(0.80 0.20 200)",
              textShadow: "0 0 40px oklch(0.75 0.19 195 / 0.5)",
            }}
          >
            AI
          </span>{" "}
          with Harvard-Grade Security.
        </h1>

        <p
          className={`text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 transition-all duration-700 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ color: "oklch(0.60 0 0)" }}
        >
          Senior Full-Stack Developer specializing in{" "}
          <span style={{ color: "oklch(0.75 0 0)" }}>Autonomous AI Agents</span> and{" "}
          <span style={{ color: "oklch(0.75 0 0)" }}>Secure Cloud Architectures</span>.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <a href="#projects">
            <Button
              size="lg"
              className="group relative px-8 py-6 text-base font-semibold rounded-xl cursor-pointer"
              style={{
                background: "oklch(0.80 0.20 200)",
                color: "oklch(0.08 0 0)",
                boxShadow: "0 0 24px oklch(0.75 0.19 195 / 0.35)",
              }}
            >
              <FolderOpen className="w-4 h-4 mr-2" />
              View Projects
            </Button>
          </a>
          <a href="#ai-twin">
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-base font-semibold rounded-xl cursor-pointer"
              style={{
                background: "oklch(0.13 0 0)",
                borderColor: "oklch(0.75 0.19 195 / 0.4)",
                color: "oklch(0.80 0.20 200)",
              }}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Chat with my AI Twin
            </Button>
          </a>
        </div>

        {/* Tech stack pills */}
        <div
          className={`flex flex-wrap items-center justify-center gap-2 mt-12 transition-all duration-700 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {["Next.js", "TypeScript", "Vercel AI SDK", "Firebase", "Framer Motion", "Node.js"].map(
            (tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="px-3 py-1 text-xs font-mono tracking-wide"
                style={{
                  background: "oklch(0.15 0 0)",
                  borderColor: "oklch(0.28 0 0)",
                  color: "oklch(0.65 0 0)",
                }}
              >
                <Zap className="w-2.5 h-2.5 mr-1.5 inline" style={{ color: "oklch(0.80 0.20 200)" }} />
                {tech}
              </Badge>
            )
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "oklch(0.40 0 0)" }}>
          scroll
        </span>
        <ArrowDown
          className="w-4 h-4 animate-bounce"
          style={{ color: "oklch(0.45 0 0)" }}
        />
      </div>
    </section>
  );
}
