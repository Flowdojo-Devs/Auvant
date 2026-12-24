import Navbar from "@/components/layout/Navbar";
import FeatureCardsSection from "@/components/sections/shared/FeatureCardsSection";
import FaqsSection from "@/components/sections/shared/FaqsSection";
import PlatformStory from "@/components/sections/products/PlatformStory";
import CapitalHeroSection from "@/components/sections/products/CapitalHeroSection";
import ClosingSection from "@/components/sections/shared/ClosingSection";

export const metadata = {
  title: "Capital Modelling - Auvant",
  description:
    "Bring your debt, equity, cash flow and financial commitments into one live capital model, and make decisions backed by the numbers.",
};

export default function CapitalModellingPage() {
  return (
    <>
      <Navbar />
      <main>
        <CapitalHeroSection />
        <FeatureCardsSection
          eyebrow="The platform"
          heading="Everything you need to run capital decisions."
          cards={[
            { icon: "/images/about/database.svg", title: "One live capital model", text: "Debt, equity, cash flow and covenants in a single, always-current view." },
            { icon: "/images/about/check-square.svg", title: "Scenario engine", text: "Test rates, funding and operating changes before you commit." },
            { icon: "/images/about/check-circle.svg", title: "Partner-reviewed", text: "A senior partner signs off every recommendation that reaches your board." },
            { icon: "/images/about/lock.svg", title: "Confidential by design", text: "Permissioned access, and your data never trains shared models." },
          ]}
        />
        <PlatformStory />
        <FaqsSection
          heading="Your questions, answered"
          text="What finance leaders ask before they model their capital with Auvant."
          items={[
            ["What is a capital model?", "A single live model of your debt, equity, cash flow and covenants across every entity, so you can see where you stand and test decisions before you make them."],
            ["Which systems does it connect to?", "Your ERP, treasury system and banks, plus any financial models you already use. Connections are read-only."],
            ["How long does it take to set up?", "Most teams have a first live position within a few weeks, depending on how many entities and facilities are involved."],
            ["Who reviews the recommendations?", "A named senior partner reviews every recommendation before it reaches your board."],
            ["How is our data kept confidential?", "Access is permissioned by entity and role, and your data is never used to train shared models."],
          ].map(([question, answer]) => ({ question, answer }))}
        />
        <ClosingSection
          heading="Book a call with one of our capital experts."
          text="Book a 45-minute briefing with a senior partner and leave with a clear view of where you stand."
          button={{ text: "Book a Demo", link: "/contact" }}
        />
      </main>
    </>
  );
}
