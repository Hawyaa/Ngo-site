import GlobalStyles from "@/components/GlobalStyles";
import HeroSection from "@/components/HeroSection";
import ImpactSection from "@/components/ImpactSection";
import KnowledgeSection from "@/components/KnowledgeSection";
import CampaignsSection from "@/components/CampaignsSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <>
      <GlobalStyles />
      <Navbar />
      <main>
        {/* Section 1 — Hero: headline left, Africa portrait right */}
        <HeroSection />

        {/* Section 2 — 4-column impact cards (newspaper style) */}
        <ImpactSection />

        {/* Section 3 — Text left, circle gallery right */}
        <KnowledgeSection />
        <CampaignsSection />
      </main>
      <Footer />
    </>
  );
}
