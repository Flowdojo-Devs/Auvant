"use client";

import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Tabs from "@/components/ui/Tabs";
import ModuleVisual from "./ModuleVisual";
import PlatformCard from "./PlatformCards";

// Tab 01 is the file list in ModuleVisual; tabs 02-06 are the cards in PlatformCards (Figma 156:6997 to 156:7960).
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
    description: "Run upside, base and stress cases on live numbers, and see which options still clear your covenants.",
    visual: { card: "scenario" },
  },
  {
    title: "Capital Strategy & Modelling",
    description: "Model debt, equity and cash as one structure, then test a refinancing or buyback before you commit.",
    visual: { card: "structure" },
  },
  {
    title: "Mandate & Deal Pipeline",
    description: "Track every live mandate from first brief to signed close, with owners, stages and next dates in view.",
    visual: { card: "pipeline" },
  },
  {
    title: "Board & Investment Materials",
    description: "Build board and investment papers straight from the live model, every figure sourced and partner-signed.",
    visual: { card: "pack" },
  },
  {
    title: "Secure Transaction Data Room",
    description: "Share lender files and diligence in an encrypted room, with access set by role and every view logged.",
    visual: { card: "room" },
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

        <Tabs tabs={tabs} stageClassName="min-h-[26.625rem]" renderVisual={(visual) => (visual.card ? <PlatformCard kind={visual.card} /> : <ModuleVisual {...visual} />)} />
      </Container>
    </section>
  );
}
