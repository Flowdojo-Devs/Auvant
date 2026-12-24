import Navbar from "@/components/layout/Navbar";
import ClosingSection from "@/components/sections/shared/ClosingSection";
import FaqsSection from "@/components/sections/shared/FaqsSection";
import ExperimentsSection from "@/components/sections/scenario/ExperimentsSection";
import HowSection from "@/components/sections/scenario/HowSection";
import HumanAiSection from "@/components/sections/scenario/HumanAiSection";
import ImpactSection from "@/components/sections/scenario/ImpactSection";
import OverviewSection from "@/components/sections/scenario/OverviewSection";
import QuoteSection from "@/components/sections/scenario/QuoteSection";
import RelatedSection from "@/components/sections/scenario/RelatedSection";
import ScenarioHeroSection from "@/components/sections/scenario/ScenarioHeroSection";
import SegmentationSection from "@/components/sections/scenario/SegmentationSection";
import TrustSection from "@/components/sections/scenario/TrustSection";
import UseCasesSection from "@/components/sections/scenario/UseCasesSection";

export const metadata = {
  title: "Scenario Planning - Auvant",
  description: "Test rates, funding and operating changes against your covenants before you commit, and take the strongest case to your board.",
};

const FAQS = [
  ["How does scenario planning work?", "Auvant builds cases for your decisions on one live capital model, measures each against the outcomes you choose, and shows how they compare. Your team keeps direction and approval over what goes forward."],
  ["How is scenario planning different from a forecast?", "A forecast gives you one view of the future. Scenario planning compares several, so you can see how rates, funding and operating changes affect headroom, liquidity and leverage before you decide."],
  ["Which outcomes can you plan against?", "Common goals include covenant headroom, liquidity, leverage, cost of debt and rating metrics. Confirm what your data supports in a demo."],
  ["Can my team approve scenarios before they go further?", "Yes. Your team reviews the cases and a senior partner signs off every recommendation before it reaches your board."],
  ["Which systems does it connect to?", "Your ERP, treasury system and banks, plus any financial models you already use. Connections are read-only."],
  ["How long does it take to get started?", "Most teams have a first live scenario within a few weeks. The timeline depends on how many entities and facilities are involved."],
].map(([question, answer]) => ({ question, answer }));

export default function ScenarioPlanningPage() {
  return (
    <>
      <Navbar />
      <main>
        <ScenarioHeroSection />
        <OverviewSection />
        <ImpactSection />
        <QuoteSection />
        <ExperimentsSection />
        <HowSection />
        <SegmentationSection />
        <UseCasesSection />
        <HumanAiSection />
        <TrustSection />
        <RelatedSection />
        <FaqsSection heading="Your questions, answered." text="How scenario planning works, how it fits your systems, and what your team controls." items={FAQS} />
        <ClosingSection heading="Turn your existing numbers into better decisions." text="Book a 45-minute briefing with a senior partner and test your first scenario." button={{ text: "Book a Demo", link: "/contact" }} />
      </main>
    </>
  );
}
