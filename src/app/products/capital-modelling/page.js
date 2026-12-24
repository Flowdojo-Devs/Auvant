import Navbar from "@/components/layout/Navbar";
import CapitalEntitiesSection from "@/components/sections/products/CapitalEntitiesSection";
import CapitalHeroSection from "@/components/sections/products/CapitalHeroSection";
import CapitalHowSection from "@/components/sections/products/CapitalHowSection";
import CapitalImpactSection from "@/components/sections/products/CapitalImpactSection";
import CapitalOverviewSection from "@/components/sections/products/CapitalOverviewSection";
import CapitalReviewSection from "@/components/sections/products/CapitalReviewSection";
import CapitalUseCasesSection from "@/components/sections/products/CapitalUseCasesSection";
import QuoteSection from "@/components/sections/scenario/QuoteSection";
import RelatedSection from "@/components/sections/scenario/RelatedSection";
import TrustSection from "@/components/sections/scenario/TrustSection";
import ClosingSection from "@/components/sections/shared/ClosingSection";
import FaqsSection from "@/components/sections/shared/FaqsSection";

export const metadata = {
  title: "Capital Modelling - Auvant",
  description: "One live model of your debt, equity, cash flow and covenants across every entity, reviewed by a senior partner.",
};

const FAQS = [
            ["What is a capital model?", "A single live model of your debt, equity, cash flow and covenants across every entity, so you can see where you stand and test decisions before you make them."],
            ["Which systems does it connect to?", "Your ERP, treasury system and banks, plus any financial models you already use. Connections are read-only."],
            ["How long does it take to set up?", "Most teams have a first live position within a few weeks, depending on how many entities and facilities are involved."],
            ["Who reviews the recommendations?", "A named senior partner reviews every recommendation before it reaches your board."],
            ["How is our data kept confidential?", "Access is permissioned by entity and role, and your data is never used to train shared models."],
          ].map(([question, answer]) => ({ question, answer }));

const TRUST = [
  { icon: "/images/about/check-circle.svg", title: "Partner-reviewed", text: "A senior partner signs off every recommendation that reaches your board." },
  { icon: "/images/about/check-square.svg", title: "Reconciled to your records", text: "Every total ties back to your ledger, treasury and bank balances." },
  { icon: "/images/about/database.svg", title: "Permissioned access", text: "Access is set by entity and role, and every change is logged." },
  { icon: "/images/about/lock.svg", title: "Confidential by design", text: "Your data never trains shared models. Request our security documentation." },
];

const RELATED = [
  { title: "Scenario Planning", text: "Test rates, funding and operating changes before you commit.", href: "/products/scenario-planning", tone: "plain", kpi: "2.05x", bars: [70, 45, 28] },
  { title: "Board Materials", text: "Board packs drafted from your live model, with every figure sourced.", href: "/products/board-materials", tone: "cool", kpi: "38 pp", bars: [55, 72, 40] },
  { title: "The Platform", text: "Six modules, one workspace, and Auvant AI to answer in plain English.", href: "/platform", tone: "warm", kpi: "1.8x", bars: [38, 60, 76] },
];

export default function CapitalModellingPage() {
  return (
    <>
      <Navbar />
      <main>
        <CapitalHeroSection />
        <CapitalOverviewSection />
        <CapitalImpactSection />
        <QuoteSection logo={null} quote="“For the first time we could see every entity, facility and covenant in one place. A refinancing question that took a week of spreadsheets now takes an afternoon.”" name="Group Treasurer" role="Listed Manufacturing Group, Europe" />
        <CapitalHowSection />
        <CapitalEntitiesSection />
        <CapitalUseCasesSection />
        <CapitalReviewSection />
        <TrustSection first="Numbers you can trust." second="Controls you can show." text="Bring your governance, access and security requirements into the model from day one." items={TRUST} />
        <RelatedSection items={RELATED} />
        <FaqsSection heading="Your questions, answered" text="What finance leaders ask before they model their capital with Auvant." items={FAQS} />
        <ClosingSection heading="Book a call with one of our capital experts." text="Book a 45-minute briefing with a senior partner and leave with a clear view of where you stand." button={{ text: "Book a Demo", link: "/contact" }} />
      </main>
    </>
  );
}
