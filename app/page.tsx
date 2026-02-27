import { LangProvider } from "@/lib/i18n";
import { NavBar } from "@/components/nav-bar";
import { HeroSection } from "@/components/hero-section";
import { HarvardBanner } from "@/components/harvard-banner";
import { SkillsBento } from "@/components/skills-bento";
import { ProjectsGrid } from "@/components/projects-grid";
import { AITerminal } from "@/components/ai-terminal";
import { TestimonialsMarquee } from "@/components/testimonials-marquee";
import { ContractorCTA } from "@/components/contractor-cta";

export default function Home() {
  return (
    <LangProvider>
      <main className="min-h-screen" style={{ background: "oklch(0.10 0 0)" }}>
        <NavBar />
        <HeroSection />
        <HarvardBanner />
        <SkillsBento />
        <ProjectsGrid />
        <AITerminal />
        <TestimonialsMarquee />
        <ContractorCTA />
      </main>
    </LangProvider>
  );
}
