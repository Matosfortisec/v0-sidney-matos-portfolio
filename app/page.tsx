import { HeaderNav } from "@/components/header-nav";
import { HeroSectionEnterprise } from "@/components/hero-section-enterprise";
import { ProofSection } from "@/components/proof-section";
import { ArchitectureVisualizer } from "@/components/architecture-visualizer";
import { AIChatDemo } from "@/components/ai-chat-demo";
import { TrackRecord } from "@/components/track-record";
import { ContactCTA } from "@/components/contact-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeaderNav />
      <HeroSectionEnterprise />
      <ProofSection />
      <ArchitectureVisualizer />
      <AIChatDemo />
      <TrackRecord />
      <ContactCTA />
      <Footer />
    </main>
  );
}
