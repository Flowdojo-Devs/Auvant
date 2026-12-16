import Navbar from "@/components/layout/Navbar";
import AskAuvantSection from "@/components/sections/platform/AskAuvantSection";
import ModulesSection from "@/components/sections/platform/ModulesSection";
import OnboardingSection from "@/components/sections/platform/OnboardingSection";
import SecuritySection from "@/components/sections/platform/SecuritySection";
import PlatformHeroSection from "@/components/sections/platform/PlatformHeroSection";
import ClosingSection from "@/components/sections/shared/ClosingSection";
import FaqsSection from "@/components/sections/shared/FaqsSection";
import StatsSection from "@/components/sections/shared/StatsSection";

// The design only has one answer; every question uses it until the others are written.
const FAQ_ANSWER =
  "No. Auvant connects read-only to the ERP, treasury, banking and planning tools you already use. Your systems stay the source of record; the platform builds the live model on top of them.";

const FAQS = [
  "Do we need to replace our ERP or planning tools?",
  "How long does setup take?",
  "Which systems can you connect to?",
  "Can our finance team use it without a partner?",
  "How does Auvant Intelligence avoid making things up?",
].map((question) => ({ question, answer: FAQ_ANSWER }));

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
          text="How setup works, what we connect to and how Auvant Intelligence stays accurate. If your question isn’t here, a partner will answer it on a short call."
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
