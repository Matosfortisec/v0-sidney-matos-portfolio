'use client';

import { useEffect, useRef } from 'react';
import { FileText, Zap, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ProofSection() {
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
    <section id="proof" className="py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-foreground">A Prova</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Diagrama técnico completo e whitepaper detalhado sobre nossa abordagem de segurança
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Technical Diagram */}
          <div className="security-card p-8 flex flex-col">
            <div className="p-4 rounded-lg bg-surface-2 border border-border mb-4 w-fit">
              <Target className="w-6 h-6 text-blue" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Diagrama Técnico</h3>
            <p className="text-muted-foreground mb-6 flex-1">
              Visualização completa da arquitetura RAG segura com todas as camadas de criptografia, isolamento de dados e conformidade.
            </p>
            <Button className="bg-blue hover:bg-blue text-background w-full">
              Ver Diagrama Interativo
            </Button>
          </div>

          {/* Whitepaper */}
          <div className="security-card p-8 flex flex-col">
            <div className="p-4 rounded-lg bg-surface-2 border border-border mb-4 w-fit">
              <FileText className="w-6 h-6 text-green" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Whitepaper de Segurança</h3>
            <p className="text-muted-foreground mb-6 flex-1">
              Documento detalhado sobre implementação de IA segura, compliance frameworks (GDPR, HIPAA, SOC 2), e best practices de produção.
            </p>
            <Button variant="outline" className="border-border hover:border-green w-full">
              Baixar PDF (2.4 MB)
            </Button>
          </div>
        </div>

        {/* Implementation Timeline */}
        <div className="mt-16 p-8 rounded-2xl border border-border bg-surface-1">
          <h3 className="text-2xl font-bold mb-8">Timeline de Implementação</h3>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { phase: 'Fase 1', duration: '1-2 semanas', title: 'Auditoria & Planejamento' },
              { phase: 'Fase 2', duration: '2-3 semanas', title: 'Implementação Core' },
              { phase: 'Fase 3', duration: '1-2 semanas', title: 'Testes & Compliance' },
              { phase: 'Fase 4', duration: '1 semana', title: 'Deploy & Monitoring' },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="security-card p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-full bg-blue/20 border border-blue flex items-center justify-center text-sm font-bold text-blue">
                      {index + 1}
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">{item.duration}</span>
                  </div>
                  <p className="font-semibold text-foreground mb-1">{item.title}</p>
                </div>
                {index < 3 && (
                  <div className="absolute top-1/2 -right-2 w-4 h-px bg-gradient-to-r from-blue to-transparent hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
