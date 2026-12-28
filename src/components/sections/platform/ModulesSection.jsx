"use client";

import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Tabs from "@/components/ui/Tabs";
import ModuleVisual from "./ModuleVisual";

// Figma designs tab 01 only: descriptions and cards for 02-06 are placeholders.
const TABS = [
  {
    title: "Client & Engagement Portfolio",
    description: "See every client under advisory, with capital outcomes tracked from the day the engagement began.",
    visual: {
      title: "MERIDIAN · FY26 MODEL",
      badge: "Encrypted · 4 Roles",
      rows: [
        ["pdf", "Lender Agreements", "12 files · updated today", "Board"],
        ["xls", "Valuation Models", "8 files · v14", "Partners", "dark"],
        ["pdf", "Board Papers · Q4", "5 files · signed", "Board"],
        ["zip", "Diligence · Calder", "41 files", "Deal team", "orange"],
      ],
    },
  },
  {
    title: "Strategic Scenario Planning",
    description: "Test refinancing, growth and downside cases side by side before you commit to one.",
    visual: {
      title: "SCENARIO LAB",
      badge: "3 Live cases",
      rows: [
        ["xls", "Base Case", "24 assumptions", "Current"],
        ["xls", "Refinance 2028 Notes", "18 changes", "Partners", "dark"],
        ["xls", "Downside · Rates", "9 changes", "Watch", "orange"],
        ["pdf", "Scenario Summary", "6 pages", "Board"],
      ],
    },
  },
  {
    title: "Capital Strategy & Modelling",
    description: "Debt, equity, cash and covenants in one model that updates as your ledgers do.",
    visual: {
      title: "CAPITAL MODEL",
      badge: "Updated today",
      rows: [
        ["xls", "Debt Schedule", "14 facilities", "Synced"],
        ["xls", "Cash Forecast", "13 weeks", "Synced"],
        ["pdf", "Covenant Tests", "4 covenants", "Watch", "orange"],
        ["xls", "Capital Plan · FY26", "3 versions", "Partners", "dark"],
      ],
    },
  },
  {
    title: "Mandate & Deal Pipeline",
    description: "Track each mandate, its owner and its next step from first brief to close.",
    visual: {
      title: "PIPELINE",
      badge: "45 Mandates",
      rows: [
        ["pdf", "Halvorsen Refinancing", "3 lenders", "Board"],
        ["zip", "Calder Acquisition", "41 files", "Deal team", "orange"],
        ["pdf", "Kestrel Equity Raise", "2 term sheets", "Partners", "dark"],
        ["pdf", "Northgate Review", "6 actions open", "Brief"],
      ],
    },
  },
  {
    title: "Board & Investment Materials",
    description: "Build board packs from the live model, with every figure traced to its source.",
    visual: {
      title: "BOARD PACK · Q4",
      badge: "Signed off",
      rows: [
        ["pdf", "Capital Allocation Memo", "12 pages", "Board"],
        ["pdf", "Risk Appendix", "7 pages", "Board"],
        ["xls", "Supporting Model", "136 sources cited", "Partners", "dark"],
        ["zip", "Prior Packs", "8 quarters", "Archive", "orange"],
      ],
    },
  },
  {
    title: "Secure Transaction Data Room",
    description: "Set access by role and mandate, and see who opened every document.",
    visual: {
      title: "DATA ROOM",
      badge: "Encrypted · 4 Roles",
      rows: [
        ["pdf", "Financial Statements", "412 files", "Board"],
        ["pdf", "Debt Agreements", "96 files", "Partners", "dark"],
        ["xls", "Management Accounts", "57 files", "Deal team", "orange"],
        ["zip", "Auditor Requests", "3 pending", "Watch", "orange"],
      ],
    },
  },
];

export default function ModulesSection({
  eyebrow = "The Platform",
  heading = "Six modules. One source of truth.",
  text = "Every module reads from the same live capital model. Change an assumption once, and every scenario, pipeline and board pack updates with it.",
  tabs = TABS,
}) {
  return (
    <section className="py-12 md:py-16 large:py-20">
      <Container className="flex flex-col gap-10 large:gap-16">
        <div className="flex flex-col gap-6 large:flex-row large:items-end large:justify-between large:gap-20" fd-parent="">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[25rem]">{heading}</h2>
          </div>
          <p className="max-w-[28.5rem] text-large text-muted">{text}</p>
        </div>

        <Tabs tabs={tabs} stageClassName="min-h-[26.625rem]" renderVisual={(visual) => <ModuleVisual {...visual} />} />
      </Container>
    </section>
  );
}
