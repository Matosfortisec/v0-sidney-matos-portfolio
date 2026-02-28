'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { useEffect, useRef } from 'react';

export function HeroSectionEnterprise() {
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
    <section id="hero" className="relative min-h-screen flex items-center pt-20" ref={ref}>
      {/* Gradient background elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue/10 rounded-full blur-3xl opacity-20 -z-10" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-green/10 rounded-full blur-3xl opacity-20 -z-10" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 rounded-full bg-surface-2 border border-border">
              <span className="text-xs font-medium text-blue">🔐 Enterprise AI Security</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance leading-tight">
              Infraestrutura de{' '}
              <span className="text-blue">IA Segura</span> Para Empresas Críticas
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Arquiteturas RAG de alto desempenho com criptografia AES-256. Implementação de IA com foco em segurança para dados críticos de negócios.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-blue hover:bg-blue text-background font-semibold gap-2 group"
              >
                Ver Demonstração
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:border-blue gap-2"
              >
                <Play className="w-4 h-4" />
                Whitepaper de Segurança
              </Button>
            </div>

            <div className="flex gap-8 pt-8 text-sm">
              <div>
                <p className="font-semibold text-foreground">10+ Anos</p>
                <p className="text-muted-foreground">Em Segurança</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">$500M+</p>
                <p className="text-muted-foreground">Em Dados Protegidos</p>
              </div>
              <div>
                <p className="font-semibold text-foreground">99.99%</p>
                <p className="text-muted-foreground">Uptime</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative h-96 lg:h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-blue/20 to-green/20 rounded-2xl blur-2xl" />
            <div className="relative h-full rounded-2xl border border-border bg-surface-1 p-6 flex flex-col justify-center items-center">
              <div className="text-center space-y-4">
                <div className="inline-block p-4 rounded-lg bg-surface-2 border border-border glow-blue">
                  <div className="text-4xl font-bold text-blue">🔐</div>
                </div>
                <p className="text-foreground font-semibold">Protegido com Padrões HarvardX</p>
                <p className="text-muted-foreground text-sm">Criptografia de Nível Militar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
