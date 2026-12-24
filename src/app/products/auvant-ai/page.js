import Navbar from "@/components/layout/Navbar";
import AiHowSection from "@/components/sections/ai/AiHowSection";
import AiStorySection from "@/components/sections/ai/AiStorySection";
import QuoteSection from "@/components/sections/scenario/QuoteSection";
import RelatedSection from "@/components/sections/scenario/RelatedSection";
import TrustSection from "@/components/sections/scenario/TrustSection";
import ClosingSection from "@/components/sections/shared/ClosingSection";
import FaqsSection from "@/components/sections/shared/FaqsSection";

export const metadata = {
  title: "Auvant AI - Auvant",
  description: "Ask your capital a question in plain English. Auvant AI answers from your live model, shows every source and is reviewed by a senior partner.",
};

const FAQS = [
  ["What is Auvant AI?", "An assistant that answers capital questions in plain English from your live model, with the sources behind every figure. A senior partner reviews what reaches your board."],
  ["Where do the answers come from?", "From your capital model, which is connected read-only to your ERP, treasury system and banks. Each figure shows its source and when it was last refreshed."],
  ["Can it make mistakes?", "Any assistant can. That is why every answer shows its sources, anything it cannot support is flagged, and a named partner reviews what goes to your board."],
  ["Is our data used to train models?", "No. Your data is permissioned by entity and role and is never used to train shared models."],
  ["Who can ask questions?", "Anyone you give access to. Permissions follow the same entity and role rules as the rest of the platform."],
  ["How long does it take to start?", "If you already have a live capital model, your team can start asking questions within days. Otherwise it follows your model's set-up, usually a few weeks."],
].map(([question, answer]) => ({ question, answer }));

const TRUST = [
  { icon: "/images/about/check-circle.svg", title: "Sources on every answer", text: "Each figure links to the system it came from and its refresh time." },
  { icon: "/images/about/check-square.svg", title: "Partner-reviewed", text: "A senior partner checks the answers that reach your board." },
  { icon: "/images/about/database.svg", title: "Your context, built in", text: "Give the model your policies, covenants and definitions." },
  { icon: "/images/about/lock.svg", title: "Private by design", text: "Your data never trains shared models. Request our security documentation." },
];

const RELATED = [
  { title: "Capital Modelling", text: "One live model of your debt, equity, cash and covenants.", href: "/products/capital-modelling", tone: "plain", kpi: "$240M", bars: [70, 45, 28] },
  { title: "Scenario Planning", text: "Test rates, funding and operating changes before you commit.", href: "/products/scenario-planning", tone: "cool", kpi: "2.05x", bars: [55, 72, 40] },
  { title: "Board Materials", text: "Board packs drafted from live numbers, every figure sourced.", href: "/products/board-materials", tone: "warm", kpi: "38 pp", bars: [38, 60, 76] },
];

export default function AuvantAiPage() {
  return (
    <>
      <Navbar />
      <main>
        <AiStorySection />
        <AiHowSection />
        <QuoteSection logo={null} quote="“I stopped waiting for a report. I ask the question, see the sources, and a partner has already checked it by the time it reaches the board.”" name="Chief Financial Officer" role="Listed Services Group, UK" />
        <TrustSection first="Answers you can defend." second="Controls you can show." text="Bring your governance, access and security requirements into every answer." items={TRUST} />
        <RelatedSection items={RELATED} />
        <FaqsSection heading="Your questions, answered." text="How Auvant AI works, where its answers come from, and who reviews them." items={FAQS} />
        <ClosingSection heading="Put a question to your capital." text="Book a 45-minute briefing with a senior partner and ask Auvant AI about your own numbers." button={{ text: "Book a Demo", link: "/contact" }} />
      </main>
    </>
  );
}
