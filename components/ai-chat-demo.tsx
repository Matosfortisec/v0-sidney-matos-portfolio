'use client';

import { useEffect, useRef } from 'react';
import { Send, Shield, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AIChatDemo() {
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

  const messages = [
    {
      role: 'user',
      content: 'Qual é o status de segurança dos dados de acesso?',
      avatar: '👤',
    },
    {
      role: 'assistant',
      content: 'Todos os dados estão criptografados com AES-256. Última auditoria concluída em 14 de fevereiro de 2025. Zero violações registradas.',
      avatar: '🤖',
    },
    {
      role: 'user',
      content: 'Quais usuários acessaram relatórios críticos hoje?',
      avatar: '👤',
    },
    {
      role: 'assistant',
      content: '3 usuários autenticados acessaram relatórios críticos hoje, com logs completos de auditoria registrados.',
      avatar: '🤖',
    },
  ];

  return (
    <section id="engine" className="py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold mb-4">
                <span className="text-foreground">O Motor: AI Twin</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Chatbot de IA interativo alimentado por segurança de nível empresarial. Seu assistente inteligente para consultas críticas.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="p-3 rounded-lg bg-surface-2 border border-border flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-green" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Respostas Seguras</p>
                  <p className="text-muted-foreground text-sm">Contexto limitado com zero acesso ao banco de dados bruto</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-3 rounded-lg bg-surface-2 border border-border flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-green" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Auditoria Completa</p>
                  <p className="text-muted-foreground text-sm">Cada consulta é registrada e pode ser rastreada</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-3 rounded-lg bg-surface-2 border border-border flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-green" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Conformidade</p>
                  <p className="text-muted-foreground text-sm">GDPR, HIPAA, SOC 2 Type II compliant</p>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="flex flex-col h-full">
            <div className="security-card p-6 flex-1 min-h-96 flex flex-col">
              {/* Header */}
              <div className="mb-6 pb-4 border-b border-border">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">Sidney AI Twin</h3>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-surface-2 border border-green/30">
                    <div className="w-2 h-2 rounded-full bg-green animate-pulse" />
                    <span className="text-xs font-medium text-green">Conexão Segura</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground flex items-center gap-2">
                  <Shield className="w-3 h-3" />
                  Sistema: Protegido pelos padrões HarvardX
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-4 overflow-y-auto mb-4">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div className="text-2xl flex-shrink-0">{message.avatar}</div>
                    <div
                      className={`max-w-xs rounded-lg p-3 ${
                        message.role === 'user'
                          ? 'bg-blue/10 border border-blue/20 text-foreground'
                          : 'bg-surface-2 border border-border text-foreground'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-2 pt-4 border-t border-border">
                <input
                  type="text"
                  placeholder="Faça uma pergunta..."
                  className="flex-1 bg-input border border-border rounded-lg px-4 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue/50"
                  disabled
                />
                <Button
                  size="sm"
                  className="bg-blue hover:bg-blue text-background"
                  disabled
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
