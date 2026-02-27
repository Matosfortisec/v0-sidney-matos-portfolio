"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Cpu, Send, ChevronRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

type Message = { role: "user" | "assistant" | "code"; content: string };

const DEMO_EN: Message[] = [
  { role: "user", content: "What makes Sidney's AI approach unique?" },
  {
    role: "assistant",
    content:
      "Sidney architects AI systems as autonomous decision-making agents — not simple chatbots. Each agent uses structured LLM orchestration with tool-calling, memory management, and observable state, built on the Vercel AI SDK. Harvard-grade security is layered in from day one.",
  },
  { role: "user", content: "Can you show a code example?" },
  {
    role: "code",
    content: `// Autonomous AI Agent — Sidney's pattern
import { streamText } from 'ai';

const result = await streamText({
  model: openai('gpt-4o'),
  system: SYSTEM_PROMPT,
  tools: {
    analyzeProspect,
    scoreEngagement,
    generateOutreach,
  },
  maxSteps: 5, // multi-step autonomous loop
});`,
  },
];

const DEMO_PT: Message[] = [
  { role: "user", content: "O que torna a abordagem IA do Sidney única?" },
  {
    role: "assistant",
    content:
      "Sidney arquiteta sistemas de IA como agentes autónomos — não simples chatbots. Cada agente usa orquestração LLM com tool-calling, gestão de memória e estado observável, construído sobre o Vercel AI SDK. Segurança de nível Harvard é integrada desde o início.",
  },
  { role: "user", content: "Pode mostrar um exemplo de código?" },
  {
    role: "code",
    content: `// Agente IA Autónomo — padrão do Sidney
import { streamText } from 'ai';

const result = await streamText({
  model: openai('gpt-4o'),
  system: SYSTEM_PROMPT,
  tools: {
    analisarProspecto,
    pontuar Engajamento,
    gerarAbordagem,
  },
  maxSteps: 5, // loop autónomo multi-passo
});`,
  },
];

export function AITerminal() {
  const { lang, t } = useLang();
  const sectionRef = useRef<HTMLElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [demoIndex, setDemoIndex] = useState(0);
  const prevLang = useRef(lang);

  // Reset demo when language changes
  useEffect(() => {
    if (prevLang.current !== lang) {
      prevLang.current = lang;
      setMessages([]);
      setDemoIndex(0);
      setIsTyping(false);
    }
  }, [lang]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const demo = lang === "pt" ? DEMO_PT : DEMO_EN;

  useEffect(() => {
    if (!visible || demoIndex >= demo.length) return;
    const msg = demo[demoIndex];
    const delay = demoIndex === 0 ? 900 : 500;
    const timer = setTimeout(() => {
      if (msg.role === "assistant" || msg.role === "code") {
        setIsTyping(true);
        const typeDelay = msg.role === "code" ? 1100 : 1400;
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
  }, [visible, demoIndex, demo]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const reply =
      lang === "pt"
        ? "Sidney está disponível para contratos de engenharia IA de elite. Entre em contacto para discutir o seu próximo projeto."
        : "Sidney is available for elite AI engineering contracts. Reach out via the contact section to discuss your next milestone.";
    setMessages((prev) => [
      ...prev,
      { role: "user", content: inputValue },
      { role: "assistant", content: reply },
    ]);
    setInputValue("");
  };

  return (
    <section
      ref={sectionRef}
      id="ai-twin"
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
          className="mb-10"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 text-xs font-mono tracking-widest uppercase"
            style={{
              background: "oklch(0.75 0.19 195 / 0.10)",
              border: "1px solid oklch(0.75 0.19 195 / 0.30)",
              color: "oklch(0.80 0.20 200)",
            }}
          >
            <Cpu size={12} aria-hidden="true" />
            04 — {t.terminal.title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance" style={{ color: "oklch(0.95 0 0)" }}>
            {t.terminal.title}
          </h2>
          <p className="mt-3 text-sm" style={{ color: "oklch(0.50 0 0)" }}>
            {t.terminal.sub}
          </p>
        </motion.div>

        {/* Terminal card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="rounded-2xl overflow-hidden"
          style={{
            background: "oklch(0.11 0 0)",
            border: "1px solid oklch(0.22 0 0)",
            boxShadow: "0 0 48px oklch(0.75 0.19 195 / 0.07)",
          }}
        >
          {/* Title bar */}
          <div
            className="flex items-center gap-3 px-5 py-3 border-b"
            style={{ background: "oklch(0.13 0 0)", borderColor: "oklch(0.20 0 0)" }}
          >
            <div className="flex gap-1.5" aria-hidden="true">
              <div className="w-3 h-3 rounded-full" style={{ background: "oklch(0.55 0.20 25)" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "oklch(0.65 0.18 80)" }} />
              <div className="w-3 h-3 rounded-full" style={{ background: "oklch(0.65 0.18 145)" }} />
            </div>
            <div className="flex items-center gap-2 ml-2">
              <Terminal size={13} style={{ color: "oklch(0.80 0.20 200)" }} aria-hidden="true" />
              <span className="text-xs font-mono" style={{ color: "oklch(0.45 0 0)" }}>
                sidney-ai-twin — next.js · vercel-ai-sdk
              </span>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "oklch(0.65 0.18 145)" }}
                aria-hidden="true"
              />
              <span className="text-xs font-mono font-semibold" style={{ color: "oklch(0.80 0.20 200)" }}>
                LIVE
              </span>
            </div>
          </div>

          {/* Messages */}
          <div
            className="h-72 overflow-y-auto p-5 space-y-4 font-mono text-sm"
            style={{ scrollbarWidth: "thin" }}
            role="log"
            aria-live="polite"
            aria-label="AI terminal conversation"
          >
            <div className="flex items-center gap-2" style={{ color: "oklch(0.38 0 0)" }}>
              <ChevronRight size={13} style={{ color: "oklch(0.80 0.20 200)" }} aria-hidden="true" />
              <span>Initializing Sidney AI v2.1 — HarvardX Security Layer active...</span>
            </div>

            {messages.map((msg, i) => (
              <div key={i}>
                {msg.role === "user" && (
                  <div className="flex items-start gap-2 flex-wrap">
                    <span style={{ color: "oklch(0.75 0.19 195 / 0.65)" }}>you@terminal:~$</span>
                    <span style={{ color: "oklch(0.85 0 0)" }}>{msg.content}</span>
                  </div>
                )}
                {msg.role === "assistant" && (
                  <div
                    className="ml-4 pl-3 border-l py-1"
                    style={{ borderColor: "oklch(0.75 0.19 195 / 0.25)", color: "oklch(0.68 0 0)" }}
                  >
                    <span style={{ color: "oklch(0.80 0.20 200)" }}>sidney.ai › </span>
                    {msg.content}
                  </div>
                )}
                {msg.role === "code" && (
                  <div
                    className="ml-4 mt-2 rounded-xl p-4 text-xs"
                    style={{
                      background: "oklch(0.09 0 0)",
                      border: "1px solid oklch(0.22 0 0)",
                    }}
                  >
                    <pre className="overflow-x-auto" style={{ color: "oklch(0.72 0 0)", whiteSpace: "pre-wrap" }}>
                      {msg.content}
                    </pre>
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 ml-4">
                <span style={{ color: "oklch(0.80 0.20 200)" }}>sidney.ai › </span>
                <span className="flex gap-1" aria-label="typing">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full animate-bounce"
                      style={{
                        background: "oklch(0.80 0.20 200)",
                        animationDelay: `${i * 150}ms`,
                      }}
                      aria-hidden="true"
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
            style={{ background: "oklch(0.12 0 0)", borderColor: "oklch(0.20 0 0)" }}
          >
            <ChevronRight size={14} style={{ color: "oklch(0.80 0.20 200)" }} aria-hidden="true" />
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder={t.terminal.prompt}
              className="flex-1 bg-transparent outline-none text-sm font-mono"
              style={{ color: "oklch(0.85 0 0)" }}
              aria-label={t.terminal.prompt}
            />
            <button
              onClick={handleSend}
              className="flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200 hover:scale-110"
              style={{
                background: "oklch(0.75 0.19 195 / 0.15)",
                border: "1px solid oklch(0.75 0.19 195 / 0.30)",
                color: "oklch(0.80 0.20 200)",
              }}
              aria-label="Send message"
            >
              <Send size={13} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
