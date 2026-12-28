import Navbar from "@/components/layout/Navbar";
import AskAuvantSection from "@/components/sections/platform/AskAuvantSection";
import ModulesSection from "@/components/sections/platform/ModulesSection";
import OnboardingSection from "@/components/sections/platform/OnboardingSection";
import SecuritySection from "@/components/sections/platform/SecuritySection";
import PlatformHeroSection from "@/components/sections/platform/PlatformHeroSection";
import ClosingSection from "@/components/sections/shared/ClosingSection";
import FaqsSection from "@/components/sections/shared/FaqsSection";
import StatsSection from "@/components/sections/shared/StatsSection";

const FAQS = [
  ["Do we need to replace our ERP or planning tools?", "No. Auvant connects read-only to the ERP, treasury, banking and planning tools you already use. Your systems stay the source of record; the platform builds the live model on top of them."],
  ["How long does setup take?", "Most teams have a first live position within a few weeks, depending on how many entities, facilities and systems are involved. Your partner agrees the plan with you in the first week."],
  ["Which systems can you connect to?", "The major ERP and treasury systems, bank feeds, data warehouses and planning spreadsheets. If you use something less common, we can usually connect it from a file export."],
  ["Can our finance team use it without a partner?", "Yes. Your team can build scenarios, ask Auvant AI questions and draft board packs on their own. The partner review is there for the decisions that go to your board, and you choose when to use it."],
  ["How does Auvant AI avoid making things up?", "It answers only from your live model, shows the source and refresh time behind every figure, and flags anything it cannot support. A named partner reviews what reaches your board."],
].map(([question, answer]) => ({ question, answer }));

export const metadata = {
  title: "Platform - Auvant",
  description: "Auvant turns your finance data into one live capital model for every scenario, board pack and AI answer.",
};

export default function PlatformPage() {
  return (
    <>
      <Navbar />
      <main>
        <PlatformHeroSection />
        <StatsSection />
        <ModulesSection />
        <AskAuvantSection />
        <OnboardingSection />
        <SecuritySection />
        <FaqsSection
          heading="Before you connect a single system"
          text="How setup works, what we connect to and how Auvant AI stays accurate. If your question isn’t here, a partner will answer it on a short call."
          items={FAQS}
        />
        <ClosingSection
          heading="See your capital in one live model."
          text="Book a demo and we will walk through the platform using a model shaped like yours."
          button={{ text: "Book a Demo", link: "/contact" }}
        />
      </main>
    </>
  );
}
