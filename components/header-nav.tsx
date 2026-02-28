'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeaderNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
          <Shield className="w-6 h-6 text-blue" />
          <div className="hidden sm:block">
            <div className="text-lg font-bold text-foreground">Sidney Matos</div>
            <div className="text-xs text-muted-foreground">AI Architect</div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('proof')}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Soluções
          </button>
          <button
            onClick={() => scrollToSection('architecture')}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Arquitetura
          </button>
          <button
            onClick={() => scrollToSection('security')}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Segurança
          </button>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-surface-1">
            <Shield className="w-4 h-4 text-emerald-green" />
            <span className="text-xs font-medium text-emerald-green">HarvardX</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-surface-1 border-b border-border px-4 py-4 space-y-3">
          <button
            onClick={() => scrollToSection('proof')}
            className="block w-full text-left text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
          >
            Soluções
          </button>
          <button
            onClick={() => scrollToSection('architecture')}
            className="block w-full text-left text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
          >
            Arquitetura
          </button>
          <button
            onClick={() => scrollToSection('security')}
            className="block w-full text-left text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
          >
            Segurança
          </button>
        </div>
      )}
    </header>
  );
}
