"use client";

import React, { createContext, useContext, useState } from "react";

export type Lang = "en" | "pt";

export const translations = {
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      hire: "Hire Me",
    },
    hero: {
      badge: "HarvardX CS50 Cybersecurity Certified",
      headline1: "Engineering AI with",
      headline2: "Harvard-Grade Security",
      sub: "Senior Full-Stack Developer specializing in Autonomous AI Agents and Secure Cloud Architectures — delivering measurable results for enterprises and startups worldwide.",
      cta_hire: "Hire Me on WhatsApp",
      cta_audit: "Send an Email",
      cta_cv: "Download Resume",
      available: "Available for contract work · Angola · Remote",
    },
    trust: {
      title: "Credentials & Authority",
      harvard: "HarvardX CS50 Cybersecurity",
      harvard_sub: "Verified · Advanced Threat Modeling",
      upwork: "Upwork Global Verified",
      upwork_sub: "Top-Rated · 100% Job Success",
      stack: "Full-Stack AI Engineer",
      stack_sub: "Next.js · AI SDK · Supabase",
      security: "Security-First Architecture",
      security_sub: "AES-256 · TLS 1.3 · OWASP",
    },
    skills: {
      title: "Technical Expertise",
      sub: "Five years of precision engineering across the full stack — from autonomous AI agents to hardened cloud infrastructure.",
      ai: "AI & Agents",
      frontend: "Frontend",
      backend: "Backend & APIs",
      security: "Security",
      cloud: "Cloud & DevOps",
      years: "years experience",
      projects_built: "projects shipped",
      uptime: "uptime SLA",
      faster: "faster delivery",
    },
    projects: {
      title: "Selected Projects",
      sub: "Real systems. Real results. Production-grade software trusted by institutions across Angola and beyond.",
      visit: "View Project",
      endiama_name: "ENDIAMA",
      endiama_desc: "Full-scale digital infrastructure for Angola's national diamond company. Secure data pipelines, internal tooling, and executive dashboards.",
      farma_name: "FarmaFácil",
      farma_desc: "AI-powered app that geolocates nearby pharmacies, checks medicine availability in real time, and provides dosage guidance.",
      nozai_finance_name: "Nozai Finance",
      nozai_finance_desc: "Intelligent financial adjustment engine that reconciles transactions, flags anomalies, and auto-generates audit reports.",
      nozai_erp_name: "Nozai ERP",
      nozai_erp_desc: "End-to-end ERP platform for Angolan SMEs covering inventory, HR, billing, and real-time analytics.",
      profit_name: "Sellerboard",
      profit_desc: "Real-time profitability tracking dashboard for e-commerce sellers. Live margin calculation, COGS breakdown, and trend analysis.",
      upwork_name: "Upwork Global",
      upwork_desc: "Top-rated profile with verified international clients across the US, UK, and Europe. 100% Job Success Score.",
      aes_name: "Secure AI Platform",
      aes_desc: "Enterprise-grade AI architecture with AES-256 encryption, zero-trust security, and autonomous agent orchestration. Handles sensitive data with military-grade protection.",
    },
    terminal: {
      title: "Sidney AI Twin",
      sub: "An autonomous tool-calling agent built with the Vercel AI SDK",
      prompt: "Ask Sidney's AI anything...",
    },
    testimonials: {
      title: "What Teams Say",
    },
    cta: {
      title: "Ready to Build Something Exceptional?",
      sub: "Available for elite remote contracts worldwide — Angola, Portugal, USA. Let's architect your next AI-powered system.",
      hire: "Hire Me on WhatsApp",
      audit: "Send an Email",
      cv: "Download Resume",
      availability: "Currently accepting new contracts",
    },
    footer: {
      rights: "All rights reserved.",
      built: "Built with Next.js 16 · AI SDK · Vercel",
    },
  },
  pt: {
    nav: {
      about: "Sobre",
      projects: "Projetos",
      skills: "Competências",
      contact: "Contacto",
      hire: "Contratar",
    },
    hero: {
      badge: "Certificado HarvardX CS50 Cibersegurança",
      headline1: "Engenharia de IA com",
      headline2: "Segurança de Nível Harvard",
      sub: "Desenvolvedor Full-Stack Sênior especializado em Agentes de IA Autônomos e Arquiteturas Cloud Seguras — entregando resultados mensuráveis para empresas e startups em todo o mundo.",
      cta_hire: "Contratar via WhatsApp",
      cta_audit: "Enviar E-mail",
      cta_cv: "Baixar Currículo",
      available: "Disponível para contratos · Angola · Remoto",
    },
    trust: {
      title: "Credenciais e Autoridade",
      harvard: "HarvardX CS50 Cibersegurança",
      harvard_sub: "Verificado · Modelagem de Ameaças",
      upwork: "Verificado no Upwork Global",
      upwork_sub: "Top-Rated · 100% Taxa de Sucesso",
      stack: "Engenheiro Full-Stack IA",
      stack_sub: "Next.js · AI SDK · Supabase",
      security: "Arquitetura Security-First",
      security_sub: "AES-256 · TLS 1.3 · OWASP",
    },
    skills: {
      title: "Expertise Técnica",
      sub: "Cinco anos de engenharia de precisão em todo o stack — de agentes IA autónomos a infraestrutura cloud protegida.",
      ai: "IA & Agentes",
      frontend: "Frontend",
      backend: "Backend & APIs",
      security: "Segurança",
      cloud: "Cloud & DevOps",
      years: "anos de experiência",
      projects_built: "projetos entregues",
      uptime: "SLA de uptime",
      faster: "entrega mais rápida",
    },
    projects: {
      title: "Projetos Selecionados",
      sub: "Sistemas reais. Resultados reais. Software de produção confiado por instituições em Angola e além.",
      visit: "Ver Projeto",
      endiama_name: "ENDIAMA",
      endiama_desc: "Infraestrutura digital completa para a empresa nacional de diamantes de Angola. Pipelines de dados seguros, ferramentas internas e dashboards executivos.",
      farma_name: "FarmaFácil",
      farma_desc: "App com IA que geolocaliza farmácias próximas, verifica disponibilidade em tempo real e fornece orientações de dosagem.",
      nozai_finance_name: "Nozai Finance",
      nozai_finance_desc: "Motor inteligente de ajuste financeiro que reconcilia transações, sinaliza anomalias e gera relatórios de auditoria automaticamente.",
      nozai_erp_name: "Nozai ERP",
      nozai_erp_desc: "Plataforma ERP completa para PMEs angolanas cobrindo estoque, RH, faturamento e análises em tempo real.",
      profit_name: "Sellerboard",
      profit_desc: "Dashboard de rastreamento de lucratividade em tempo real para vendedores. Cálculo de margem ao vivo e análise de tendências.",
      upwork_name: "Upwork Global",
      upwork_desc: "Perfil top-rated com clientes verificados nos EUA, Reino Unido e Europa. 100% de taxa de sucesso.",
      aes_name: "Plataforma Segura de IA",
      aes_desc: "Arquitetura de IA de nível empresarial com encriptação AES-256, segurança zero-trust e orquestração de agentes autónomos. Protege dados sensíveis com segurança de nível militar.",
    },
    terminal: {
      title: "Sidney AI Twin",
      sub: "Um agente autônomo com tool-calling construído com o Vercel AI SDK",
      prompt: "Pergunte à IA de Sidney...",
    },
    testimonials: {
      title: "O Que as Equipas Dizem",
    },
    cta: {
      title: "Pronto para Construir Algo Excepcional?",
      sub: "Disponível para contratos remotos de elite mundialmente — Angola, Portugal, EUA. Vamos arquitetar o seu próximo sistema.",
      hire: "Contratar via WhatsApp",
      audit: "Enviar E-mail",
      cv: "Baixar Currículo",
      availability: "Aceitando novos contratos atualmente",
    },
    footer: {
      rights: "Todos os direitos reservados.",
      built: "Construído com Next.js 16 · AI SDK · Vercel",
    },
  },
} as const;

type Translations = typeof translations.en;

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translations;
}

const LangContext = createContext<LangContextType | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LangContext.Provider
      value={{ lang, setLang, t: translations[lang] as unknown as Translations }}
    >
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
