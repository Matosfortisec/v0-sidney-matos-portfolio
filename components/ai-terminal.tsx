"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal, Cpu, Send, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const DEMO_EXCHANGES = [
  {
    role: "user" as const,
    content: "What makes Sidney's AI approach unique?",
  },
  {
    role: "assistant" as const,
    content:
      "Sidney architects AI systems as autonomous decision-making agents, not simple chatbots. Each agent uses structured LLM orchestration with tool-calling, memory management, and observable state — built on the Vercel AI SDK. Security is layered in from day one following Harvard-grade threat models.",
    typing: true,
  },
  {
    role: "user" as const,
    content: "Can you give me a code example?",
  },
  {
    role: "code" as const,
    content: `// AI Prospecting Agent — Sidney's pattern
import { streamText } from 'ai';

const agent = await streamText({
  model: openai('gpt-4o'),
  system: SYSTEM_PROMPT,
  tools: {
    analyzeProspect,
    scoreEngagement,
    generateOutreach,
  },
  maxSteps: 5, // autonomous multi-step
});`,
  },
];

type Message = { role: "user" | "assistant" | "code"; content: string; typing?: boolean };

export function AITerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [demoIndex, setDemoIndex] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Auto-play demo
  useEffect(() => {
    if (!visible) return;
    if (demoIndex >= DEMO_EXCHANGES.length) return;

    const delay = demoIndex === 0 ? 1000 : 600;
    const timer = setTimeout(() => {
      const msg = DEMO_EXCHANGES[demoIndex];
      if (msg.role === "assistant" || msg.role === "code") {
        setIsTyping(true);
        const typeDelay = msg.role === "code" ? 1200 : 1500;
        setTimeout(() => {
          setIsTyping(false);
          setMessages((prev) => [...prev, msg]);
          setDemoIndex((i) => i + 1);
        }, typeDelay);
      } else {
        setMessages((prev) => [...prev, msg]);
        setDemoIndex((i) => i + 1);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [visible, demoIndex]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", content: inputValue },
      {
        role: "assistant",
        content:
          "Sidney is available for elite AI engineering contracts. Reach out via the contact section to discuss your next milestone.",
      },
    ]);
    setInputValue("");
  };

  return (
    <section ref={ref} className="py-20 px-4" id="ai-twin">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className={`mb-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-mono tracking-widest uppercase"
            style={{
              background: "oklch(0.75 0.19 195 / 0.10)",
              border: "1px solid oklch(0.75 0.19 195 / 0.3)",
              color: "oklch(0.80 0.20 200)",
            }}
          >
            <Cpu className="w-3 h-3" /> AI Agent Demo
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance" style={{ color: "oklch(0.96 0 0)" }}>
            Chat with my{" "}
            <span style={{ color: "oklch(0.80 0.20 200)" }}>AI Twin.</span>
          </h2>
          <p className="mt-3 text-base" style={{ color: "oklch(0.55 0 0)" }}>
            Powered by Vercel AI SDK. Ask it anything about my experience, approach, or availability.
          </p>
        </div>

        {/* Terminal card */}
        <div
          className={`rounded-2xl border overflow-hidden transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{
            background: "oklch(0.11 0 0)",
            borderColor: "oklch(0.22 0 0)",
            boxShadow: "0 0 40px oklch(0.75 0.19 195 / 0.06)",
          }}
        >
          {/* Title bar */}
          <div
            className="flex items-center gap-3 px-5 py-3 border-b"
            style={{ borderColor: "oklch(0.20 0 0)", background: "oklch(0.13 0 0)" }}
          >
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: "oklch(0.55 0.20 25)" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "oklch(0.65 0.18 80)" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "oklch(0.65 0.18 145)" }} />
            </div>
            <div className="flex items-center gap-2 ml-2">
              <Terminal className="w-3.5 h-3.5" style={{ color: "oklch(0.80 0.20 200)" }} />
              <span className="text-xs font-mono" style={{ color: "oklch(0.50 0 0)" }}>
                sidney-ai-twin — node v20.11.0
              </span>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[oklch(0.65_0.18_145)] animate-pulse" />
              <span className="text-xs font-mono" style={{ color: "oklch(0.80 0.20 200)" }}>
                LIVE
              </span>
            </div>
          </div>

          {/* Messages area */}
          <div className="h-72 overflow-y-auto p-5 space-y-4 font-mono text-sm" style={{ scrollbarWidth: "thin" }}>
            {/* System boot line */}
            <div className="flex items-center gap-2" style={{ color: "oklch(0.42 0 0)" }}>
              <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "oklch(0.80 0.20 200)" }} />
              <span>Initializing Sidney AI v2.1 — HarvardX Security Layer active...</span>
            </div>

            {messages.map((msg, i) => (
              <div key={i}>
                {msg.role === "user" && (
                  <div className="flex items-start gap-2">
                    <span style={{ color: "oklch(0.75 0.19 195 / 0.7)" }}>you@terminal:~$</span>
                    <span style={{ color: "oklch(0.85 0 0)" }}>{msg.content}</span>
                  </div>
                )}
                {msg.role === "assistant" && (
                  <div
                    className="ml-4 pl-3 border-l py-1"
                    style={{ borderColor: "oklch(0.75 0.19 195 / 0.25)", color: "oklch(0.70 0 0)" }}
                  >
                    <span style={{ color: "oklch(0.80 0.20 200)" }}>sidney.ai › </span>
                    {msg.content}
                  </div>
                )}
                {msg.role === "code" && (
                  <div
                    className="ml-4 mt-2 rounded-lg p-4 text-xs"
                    style={{ background: "oklch(0.09 0 0)", border: "1px solid oklch(0.22 0 0)" }}
                  >
                    <pre style={{ color: "oklch(0.75 0 0)", whiteSpace: "pre-wrap" }}>{msg.content}</pre>
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 ml-4">
                <span style={{ color: "oklch(0.80 0.20 200)" }}>sidney.ai › </span>
                <span className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full animate-bounce"
                      style={{
                        background: "oklch(0.80 0.20 200)",
                        animationDelay: `${i * 150}ms`,
                      }}
                    />
                  ))}
                </span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input bar */}
          <div
            className="flex items-center gap-3 px-5 py-3 border-t"
            style={{ borderColor: "oklch(0.20 0 0)", background: "oklch(0.12 0 0)" }}
          >
            <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: "oklch(0.80 0.20 200)" }} />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask me anything..."
              className="flex-1 bg-transparent outline-none text-sm font-mono placeholder:text-[oklch(0.35_0_0)]"
              style={{ color: "oklch(0.85 0 0)" }}
            />
            <Button
              size="sm"
              onClick={handleSend}
              className="rounded-lg"
              style={{
                background: "oklch(0.75 0.19 195 / 0.15)",
                border: "1px solid oklch(0.75 0.19 195 / 0.3)",
                color: "oklch(0.80 0.20 200)",
              }}
            >
              <Send className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
