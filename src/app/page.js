import Navbar from "@/components/layout/Navbar";
import FaqsSection from "@/components/sections/shared/FaqsSection";
import HeroSection from "@/components/sections/home/HeroSection";
import LogoMarquee from "@/components/sections/shared/LogoMarquee";
import ClosingSection from "@/components/sections/shared/ClosingSection";
import DataSection from "@/components/sections/home/DataSection";
import IntegrationsSection from "@/components/sections/home/IntegrationsSection";
import StoriesSection from "@/components/sections/home/StoriesSection";
import PricingSection from "@/components/sections/home/PricingSection";
import ProcessSection from "@/components/sections/home/ProcessSection";
import TimelineSection from "@/components/sections/home/TimelineSection";
import WorkspaceSection from "@/components/sections/home/WorkspaceSection";

// Static content while the page is built section by section; Sanity comes in Phase 3.
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <LogoMarquee />
        <WorkspaceSection />
        <TimelineSection />
        <ProcessSection />
        <DataSection />
        <IntegrationsSection />
        <StoriesSection />
        <PricingSection />
        <FaqsSection />
        <ClosingSection />
      </main>
    </>
  );
}
