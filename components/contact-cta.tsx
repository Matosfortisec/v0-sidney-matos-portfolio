'use client';

import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar, Mail } from 'lucide-react';

export function ContactCTA() {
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
    <section className="py-20 relative" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue/5 to-green/5 rounded-3xl -z-10" />

        <div className="text-center space-y-8">
          <h2 className="text-5xl sm:text-6xl font-bold">
            Pronto para Escalar com <span className="text-blue">IA Segura?</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Implantação de infraestrutura de IA enterprise em 4-6 semanas. Consultoria técnica estratégica desde o primeiro dia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" className="bg-blue hover:bg-blue text-background font-semibold gap-2">
              <Calendar className="w-5 h-5" />
              Agendar Consulta Técnica
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:border-blue gap-2">
              <Mail className="w-5 h-5" />
              Enviar Email
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center pt-12 border-t border-border">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Disponibilidade</p>
              <p className="font-semibold text-foreground">Imediato</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Retorno de Investimento</p>
              <p className="font-semibold text-foreground">3-6 meses</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Suporte</p>
              <p className="font-semibold text-foreground">24/7 Dedicado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
