import Navbar from "@/components/layout/Navbar";
import IndustriesHeroSection from "@/components/sections/industries/IndustriesHeroSection";
import SpotlightSection from "@/components/sections/industries/SpotlightSection";
import ResultsSection from "@/components/sections/industries/ResultsSection";
import SectorsSection from "@/components/sections/industries/SectorsSection";
import ClosingSection from "@/components/sections/shared/ClosingSection";
import FaqsSection from "@/components/sections/shared/FaqsSection";
import FeatureCardsSection from "@/components/sections/shared/FeatureCardsSection";
import LogoMarquee from "@/components/sections/shared/LogoMarquee";
import StatsSection from "@/components/sections/shared/StatsSection";

const STATS = [
  { value: "46", label: "Active mandates" },
  { value: "$24.8B", label: "Capital under advisory" },
  { value: "6", label: "Specialist sectors" },
  { value: "22", label: "Markets served" },
];

const step = (icon, title, text) => ({ icon: `/images/industries/step-${icon}.svg`, title, text });

const STEPS = [
  step("brain", "Understand", "We learn your sector’s capital cycle, drivers and constraints before we model anything."),
  step("option", "Model", "Your numbers flow into one live model, with scenarios built around your sector’s real risks."),
  step("stack", "Decide", "A named partner brings tested options and signs the recommendation that goes to your board."),
  step("brackets", "Track", "After the decision, we track the outcome against plan and against sector peers."),
];

const FAQS = [
  ["Do you only work with these six sectors?", "They are where most of our mandates sit, not a hard limit. If your sector isn’t listed, a partner will tell you honestly whether we have the experience to help."],
  ["How do you handle sector rules and covenants?", "We build them into the model from the start: the covenants in your facilities, the regulatory limits that apply to your sector and the triggers that matter, so you see headroom before a lender does."],
  ["Do your partners have sector experience?", "Yes. Each mandate is led by a partner who has worked inside the sector, as a CFO, treasurer or strategy lead, and who signs the recommendation that goes to your board."],
  ["Can you benchmark us against sector peers?", "Yes. We compare leverage, liquidity, returns and funding costs with sector peers, so your board can see how a decision looks against the market and not only against plan."],
  ["Do you work with private and listed companies?", "Both. Listed groups usually need tighter reporting and market disclosure, and private groups often need support with lenders and sponsors. The model handles either."],
].map(([question, answer]) => ({ question, answer }));

export const metadata = {
  title: "Industries - Auvant",
  description:
    "Each sector runs on its own capital rhythm. Auvant's partners have worked inside yours, so every recommendation fits how your business earns, spends and borrows.",
};

export default function IndustriesPage() {
  return (
    <>
      <Navbar />
      <main>
        <IndustriesHeroSection />
        <StatsSection stats={STATS} />
        <SectorsSection />
        <SpotlightSection />
        <LogoMarquee />
        <FeatureCardsSection
          eyebrow="How We Work"
          heading="Four steps, the same in every sector."
          headingClassName="max-w-[54rem]"
          cards={STEPS}
          spacing="large:py-20"
        />
        <ResultsSection />
        <FaqsSection
          heading="Sector questions, answered plainly"
          text="What leaders in energy, industrials, healthcare, technology, consumer and automotive ask before their first briefing."
          items={FAQS}
        />
        <ClosingSection
          heading="Talk to a partner who knows your sector."
          text="Book a 45-minute briefing with a partner who has advised companies like yours on the decision you are facing."
          button={{ text: "Book a Briefing", link: "/contact" }}
        />
      </main>
    </>
  );
}
