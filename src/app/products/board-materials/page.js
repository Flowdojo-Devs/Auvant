import Navbar from "@/components/layout/Navbar";
import BoardHeroSection from "@/components/sections/board/BoardHeroSection";
import ContentsSection from "@/components/sections/board/ContentsSection";
import DraftSection from "@/components/sections/board/DraftSection";
import HowSection from "@/components/sections/board/HowSection";
import ImpactSection from "@/components/sections/board/ImpactSection";
import OverviewSection from "@/components/sections/board/OverviewSection";
import SourcesSection from "@/components/sections/board/SourcesSection";
import UseCasesSection from "@/components/sections/board/UseCasesSection";
import QuoteSection from "@/components/sections/scenario/QuoteSection";
import RelatedSection from "@/components/sections/scenario/RelatedSection";
import TrustSection from "@/components/sections/scenario/TrustSection";
import ClosingSection from "@/components/sections/shared/ClosingSection";
import FaqsSection from "@/components/sections/shared/FaqsSection";

export const metadata = {
  title: "Board Materials - Auvant",
  description: "Board packs drafted from your live capital model, with every figure tied to its source and reviewed by a senior partner before it reaches directors.",
};

const FAQS = [
  ["What are board materials?", "The documents directors use to oversee the business: the quarterly pack, decision papers, audit committee reports and lender or investor updates. Auvant drafts them from your live capital model."],
  ["Does Auvant replace our finance team's work?", "No. Auvant gathers the numbers, ties them out and writes a first draft. Your team decides the message and approves every version."],
  ["How do you make sure the figures are right?", "Each figure is linked to the system it came from and checked against the ledger. Anything that cannot be supported is flagged for your team before the pack goes anywhere."],
  ["Can we keep our existing pack format?", "Yes. We start from your last pack and keep its order, style and house language, then improve it with your team over the first few meetings."],
  ["Who sees the pack before directors?", "Only the people you name. Every version is logged, and nothing is released without an approver from your team."],
  ["How long does it take to get started?", "Most teams rebuild their latest pack on live data within a few weeks. The timeline depends on how many entities and systems are involved."],
].map(([question, answer]) => ({ question, answer }));

const TRUST = [
  { icon: "/images/about/check-circle.svg", title: "Approval before release", text: "Every version needs a named approver on your team before directors see it." },
  { icon: "/images/about/check-square.svg", title: "A partner alongside you", text: "A senior partner reads each pack and challenges the story before it goes out." },
  { icon: "/images/about/database.svg", title: "A full audit trail", text: "Each figure, edit and approval is logged, so the committee can follow it." },
  { icon: "/images/about/lock.svg", title: "Security documentation", text: "Review our security information and request the details your team needs." },
];

const RELATED = [
  { title: "Capital Modelling", text: "One live model of your debt, equity, cash flow and covenants.", href: "/products/capital-modelling", tone: "plain", kpi: "$240M", bars: [70, 45, 28] },
  { title: "Scenario Planning", text: "Test rates, funding and operating changes before you commit.", href: "/products/scenario-planning", tone: "cool", kpi: "2.05x", bars: [55, 72, 40] },
  { title: "The Platform", text: "Six modules, one workspace, and Auvant AI to answer in plain English.", href: "/platform", tone: "warm", kpi: "1.8x", bars: [38, 60, 76] },
];

export default function BoardMaterialsPage() {
  return (
    <>
      <Navbar />
      <main>
        <BoardHeroSection />
        <OverviewSection />
        <ImpactSection />
        <QuoteSection logo={null} quote="“The pack used to take us two weeks of late nights. Now every figure has a source, the draft is ready days earlier, and our directors spend the meeting on strategy rather than arithmetic.”" name="Chief Financial Officer" role="Listed Infrastructure Group, North America" />
        <ContentsSection />
        <HowSection />
        <SourcesSection />
        <UseCasesSection />
        <DraftSection />
        <TrustSection first="Present with confidence." second="Keep every record." text="Bring your governance, approval and security requirements into the pack from the first draft." items={TRUST} />
        <RelatedSection items={RELATED} />
        <FaqsSection heading="Your questions, answered." text="How board materials are built, who approves them, and how they fit your governance." items={FAQS} />
        <ClosingSection heading="Walk into the boardroom ready." text="Book a 45-minute briefing with a senior partner and see your last pack rebuilt on live data." button={{ text: "Book a Demo", link: "/contact" }} />
      </main>
    </>
  );
}
