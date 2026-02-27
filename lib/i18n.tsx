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
      badge: "HarvardX Cybersecurity Certified",
      headline1: "Engineering the Future of AI",
      headline2: "with Harvard-Grade Security.",
      sub: "Senior Full-Stack Engineer · Autonomous AI Agents · Secure Cloud Architectures",
      cta_hire: "Hire for Elite Contracts",
      cta_audit: "Request Secure Audit",
      cta_cv: "Download CV",
      available: "Available for remote contracts",
    },
    trust: {
      title: "Credentials & Trust",
      harvard: "HarvardX Certified",
      harvard_sub: "Cybersecurity · CS50",
      upwork: "Verified Freelancer",
      upwork_sub: "Global Clients · 5★",
      stack: "Full-Stack Expert",
      stack_sub: "Next.js · AI SDK · Supabase",
      security: "Security-First",
      security_sub: "AES-256 · TLS 1.3",
    },
    skills: {
      title: "Technical Mastery",
      sub: "A decade of battle-tested expertise across the full stack.",
      ai: "AI & Agents",
      frontend: "Frontend",
      backend: "Backend",
      security: "Security",
      cloud: "Cloud & DevOps",
      years: "years",
      projects_built: "projects built",
      uptime: "uptime SLA",
      faster: "faster delivery",
    },
    projects: {
      title: "Work & Projects",
      sub: "Production systems trusted by institutions across Angola and beyond.",
      visit: "Visit Project",
      endiama_name: "ENDIAMA",
      endiama_desc: "Institutional infrastructure for the Angolan diamond sector. Enterprise-grade security and data integrity.",
      farma_name: "FarmaFácil",
      farma_desc: "AI-driven real-time medicine geolocator. Find pharmacies, availability and prices near you.",
      nozai_finance_name: "Nozai Finance",
      nozai_finance_desc: "Intelligent financial adjustment and accounting system with AI-powered reconciliation.",
      nozai_erp_name: "Nozai ERP",
      nozai_erp_desc: "Next-gen integrated management platform for Angolan enterprises. Full ERP suite.",
      profit_name: "Global Profit Dashboard",
      profit_desc: "Sellerboard integration for real-time profitability analytics across international markets.",
      upwork_name: "Freelance Portfolio",
      upwork_desc: "Verified history on Upwork with global clients across USA, Portugal, and Europe.",
    },
    terminal: {
      title: "AI Twin Terminal",
      sub: "Sidney's AI logic — live demo",
      prompt: "Ask Sidney's AI...",
    },
    testimonials: {
      title: "What Teams Say",
    },
    cta: {
      title: "Ready to build something exceptional?",
      sub: "Available for elite remote contracts worldwide — Angola, Portugal, USA.",
      hire: "Hire for Elite Contracts",
      audit: "Request Secure Audit",
      cv: "Download English CV",
    },
    footer: {
      rights: "All rights reserved.",
      built: "Built with Next.js, AI SDK & Vercel",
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
      badge: "Certificado HarvardX em Cibersegurança",
      headline1: "Engenhando o Futuro da IA",
      headline2: "com Segurança de Nível Harvard.",
      sub: "Engenheiro Full-Stack Sénior · Agentes IA Autónomos · Arquitecturas Cloud Seguras",
      cta_hire: "Contratar para Projetos Elite",
      cta_audit: "Solicitar Auditoria Segura",
      cta_cv: "Baixar CV",
      available: "Disponível para contratos remotos",
    },
    trust: {
      title: "Credenciais & Confiança",
      harvard: "Certificado HarvardX",
      harvard_sub: "Cibersegurança · CS50",
      upwork: "Freelancer Verificado",
      upwork_sub: "Clientes Globais · 5★",
      stack: "Especialista Full-Stack",
      stack_sub: "Next.js · AI SDK · Supabase",
      security: "Segurança em Primeiro",
      security_sub: "AES-256 · TLS 1.3",
    },
    skills: {
      title: "Domínio Técnico",
      sub: "Uma década de experiência comprovada em toda a stack.",
      ai: "IA & Agentes",
      frontend: "Frontend",
      backend: "Backend",
      security: "Segurança",
      cloud: "Cloud & DevOps",
      years: "anos",
      projects_built: "projetos entregues",
      uptime: "SLA de uptime",
      faster: "entrega mais rápida",
    },
    projects: {
      title: "Trabalho & Projetos",
      sub: "Sistemas em produção confiados por instituições em Angola e além.",
      visit: "Ver Projeto",
      endiama_name: "ENDIAMA",
      endiama_desc: "Infraestrutura institucional para o setor diamantífero angolano. Segurança e integridade de dados de nível enterprise.",
      farma_name: "FarmaFácil",
      farma_desc: "Geolocalizador de medicamentos em tempo real com IA. Encontre farmácias, disponibilidade e preços próximos.",
      nozai_finance_name: "Nozai Finance",
      nozai_finance_desc: "Sistema inteligente de ajuste financeiro e contabilidade com reconciliação por IA.",
      nozai_erp_name: "Nozai ERP",
      nozai_erp_desc: "Plataforma de gestão integrada de próxima geração para empresas angolanas. Suite ERP completa.",
      profit_name: "Dashboard de Lucro Global",
      profit_desc: "Integração com Sellerboard para análise de rentabilidade em tempo real em mercados internacionais.",
      upwork_name: "Portfólio Freelance",
      upwork_desc: "Histórico verificado no Upwork com clientes globais nos EUA, Portugal e Europa.",
    },
    terminal: {
      title: "Terminal IA Twin",
      sub: "A lógica IA de Sidney — demonstração ao vivo",
      prompt: "Pergunte à IA de Sidney...",
    },
    testimonials: {
      title: "O Que as Equipas Dizem",
    },
    cta: {
      title: "Pronto para construir algo excecional?",
      sub: "Disponível para contratos remotos elite mundialmente — Angola, Portugal, EUA.",
      hire: "Contratar para Projetos Elite",
      audit: "Solicitar Auditoria Segura",
      cv: "Baixar CV em Inglês",
    },
    footer: {
      rights: "Todos os direitos reservados.",
      built: "Construído com Next.js, AI SDK & Vercel",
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
  const t = translations[lang];
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
