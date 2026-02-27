import { NavBar } from "@/components/nav-bar";
import { HeroSection } from "@/components/hero-section";
import { HarvardBanner } from "@/components/harvard-banner";
import { SkillsBento } from "@/components/skills-bento";
import { AITerminal } from "@/components/ai-terminal";
import { WorkVictories } from "@/components/work-victories";
import { ContractorCTA } from "@/components/contractor-cta";

export default function Home() {
  return (
    <main
      className="min-h-screen"
      style={{ background: "oklch(0.10 0 0)" }}
    >
      <NavBar />
      <HeroSection />
      <HarvardBanner />
      <SkillsBento />
      <AITerminal />
      <WorkVictories />
      <div id="contractor">
        <ContractorCTA />
      </div>
    </main>
  );
}
