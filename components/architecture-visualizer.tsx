'use client';

import { useEffect, useRef } from 'react';
import { Lock, Server, Database, Zap, Shield, Key } from 'lucide-react';

export function ArchitectureVisualizer() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="architecture" className="py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-foreground">Arquitetura Técnica</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fluxo seguro de dados com múltiplas camadas de criptografia e isolamento
          </p>
        </div>

        {/* Architecture Flow */}
        <div className="bg-surface-1 rounded-2xl border border-border p-8 overflow-x-auto">
          <div className="flex items-center justify-center gap-4 min-w-max">
            {/* Input */}
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-lg bg-surface-2 border border-border glow-blue">
                <Zap className="w-6 h-6 text-blue" />
              </div>
              <p className="text-xs font-medium text-muted-foreground whitespace-nowrap">Entrada do Usuário</p>
            </div>

            {/* Arrow */}
            <div className="w-8 h-px bg-gradient-to-r from-blue to-transparent" />

            {/* TLS Encryption */}
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-lg bg-surface-2 border border-blue/30 glow-blue">
                <Lock className="w-6 h-6 text-blue" />
              </div>
              <p className="text-xs font-medium text-blue whitespace-nowrap">TLS 1.3</p>
            </div>

            {/* Arrow */}
            <div className="w-8 h-px bg-gradient-to-r from-blue to-transparent" />

            {/* Server */}
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-lg bg-surface-2 border border-border">
                <Server className="w-6 h-6 text-foreground" />
              </div>
              <p className="text-xs font-medium text-muted-foreground whitespace-nowrap">Next.js Edge</p>
            </div>

            {/* Arrow */}
            <div className="w-8 h-px bg-gradient-to-r from-foreground/20 to-transparent" />

            {/* AES Decryption */}
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-lg bg-surface-2 border border-green/30 glow-green">
                <Key className="w-6 h-6 text-green" />
              </div>
              <p className="text-xs font-medium text-green whitespace-nowrap">AES-256</p>
            </div>

            {/* Arrow */}
            <div className="w-8 h-px bg-gradient-to-r from-green to-transparent" />

            {/* Database */}
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-lg bg-surface-2 border border-border">
                <Database className="w-6 h-6 text-foreground" />
              </div>
              <p className="text-xs font-medium text-muted-foreground whitespace-nowrap">Supabase Vector</p>
            </div>

            {/* Arrow */}
            <div className="w-8 h-px bg-gradient-to-r from-foreground/20 to-transparent" />

            {/* LLM Context */}
            <div className="flex flex-col items-center gap-2">
              <div className="p-4 rounded-lg bg-surface-2 border border-border">
                <Shield className="w-6 h-6 text-foreground" />
              </div>
              <p className="text-xs font-medium text-muted-foreground whitespace-nowrap">LLM Seguro</p>
            </div>
          </div>
        </div>

        {/* Security Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {/* Card 1 */}
          <div className="security-card p-8">
            <div className="p-3 rounded-lg bg-surface-2 border border-border w-fit mb-4">
              <Lock className="w-6 h-6 text-blue" />
            </div>
            <h3 className="text-lg font-bold mb-2">AES-256-GCM</h3>
            <p className="text-muted-foreground text-sm">
              Criptografia de nível militar para dados em repouso. Padrão NIST aprovado.
            </p>
          </div>

          {/* Card 2 */}
          <div className="security-card p-8">
            <div className="p-3 rounded-lg bg-surface-2 border border-border w-fit mb-4">
              <Shield className="w-6 h-6 text-green" />
            </div>
            <h3 className="text-lg font-bold mb-2">RLS (Row-Level Security)</h3>
            <p className="text-muted-foreground text-sm">
              Isolamento físico de dados entre usuários. Controle de acesso granular.
            </p>
          </div>

          {/* Card 3 */}
          <div className="security-card p-8">
            <div className="p-3 rounded-lg bg-surface-2 border border-border w-fit mb-4">
              <Zap className="w-6 h-6 text-blue" />
            </div>
            <h3 className="text-lg font-bold mb-2">RAG Zero-Knowledge</h3>
            <p className="text-muted-foreground text-sm">
              LLMs veem apenas contexto necessário. Nunca acessam banco de dados bruto.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
