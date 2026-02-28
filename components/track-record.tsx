'use client';

import { useEffect, useRef } from 'react';
import { Building2, TrendingUp, Users, Shield } from 'lucide-react';

export function TrackRecord() {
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

  const projects = [
    {
      name: 'ENDIAMA - Angola',
      role: 'Infrastructure Architect',
      description: 'Arquitetura segura de IA para gestão de recursos críticos. Criptografia AES-256 implementada para dados sensíveis de mineração.',
      icon: Building2,
      stats: ['$50M+ em dados protegidos', '99.99% uptime', '0 violações'],
    },
    {
      name: 'Nozai ERP',
      role: 'Security Lead',
      description: 'Plataforma ERP enterprise com RAG seguro. Implementação de RLS para isolamento multi-tenant com compliance GDPR.',
      icon: TrendingUp,
      stats: ['2000+ usuários', '500K+ transações/dia', 'SOC 2 Type II'],
    },
    {
      name: 'Fintech Platform',
      role: 'AI Systems Architect',
      description: 'Sistema de detecção de fraudes com IA. Machine learning seguro com dados criptografados em repouso e em trânsito.',
      icon: Users,
      stats: ['$200M+ em fraudes bloqueados', '98% detecção', 'PCI-DSS v3.2.1'],
    },
    {
      name: 'Healthcare Network',
      role: 'Compliance Officer',
      description: 'Rede segura de dados médicos com IA diagnóstica. Implementação HIPAA com auditoria completa e controle de acesso granular.',
      icon: Shield,
      stats: ['100K+ pacientes', 'HIPAA compliant', 'Auditoria anual'],
    },
  ];

  return (
    <section id="track-record" className="py-20 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Histórico de Projetos Críticos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experiência comprovada com infraestrutura crítica e certificação em cibersegurança
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div key={index} className="security-card p-8 group">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-surface-2 border border-border group-hover:border-blue/30 transition-colors">
                    <Icon className="w-6 h-6 text-blue" />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-1 text-foreground">{project.name}</h3>
                <p className="text-sm text-blue mb-3">{project.role}</p>
                <p className="text-muted-foreground text-sm mb-6">{project.description}</p>

                <div className="space-y-2 pt-4 border-t border-border">
                  {project.stats.map((stat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-green" />
                      {stat}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications */}
        <div className="mt-16 p-8 rounded-2xl border border-border bg-surface-1">
          <h3 className="text-2xl font-bold mb-6">Certificações & Credenciais</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {['HarvardX Cybersecurity', 'AWS Certified', 'CISSP', 'SOC 2 Auditor'].map(
              (cert, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-surface-2 border border-border text-center"
                >
                  <Shield className="w-5 h-5 text-emerald-green mx-auto mb-2" />
                  <p className="text-sm font-medium">{cert}</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
