'use client';

import { Mail, Linkedin, Github, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-bold text-foreground">Sidney Matos</h3>
            <p className="text-sm text-muted-foreground">
              AI Architect especializado em segurança empresarial e arquiteturas RAG.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-surface-2 border border-border hover:border-blue transition-colors">
                <Linkedin className="w-4 h-4 text-muted-foreground hover:text-blue" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-surface-2 border border-border hover:border-blue transition-colors">
                <Github className="w-4 h-4 text-muted-foreground hover:text-blue" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-surface-2 border border-border hover:border-blue transition-colors">
                <Twitter className="w-4 h-4 text-muted-foreground hover:text-blue" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Soluções</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">IA Segura</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">RAG Enterprise</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Compliance</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Consultoria</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Whitepaper</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Diagrama Técnico</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Documentação</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue" />
                <a href="mailto:contact@example.com" className="hover:text-foreground transition-colors">
                  contact@sidney.dev
                </a>
              </li>
              <li className="text-muted-foreground">+55 (21) 98765-4321</li>
              <li className="text-muted-foreground">Rio de Janeiro, Brasil</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>&copy; 2025 Sidney Matos. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Privacidade</a>
            <a href="#" className="hover:text-foreground transition-colors">Termos</a>
            <a href="#" className="hover:text-foreground transition-colors">Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
