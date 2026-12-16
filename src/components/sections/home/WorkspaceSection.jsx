"use client";

import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import WorkspaceVisual from "./WorkspaceVisual";
import Tabs from "@/components/ui/Tabs";

// Props mirror the future Sanity fields.
// Figma only designs tab 01: the copy and visuals for 02-04 are placeholders.
const TABS = [
  {
    title: "A Live Capital Model, Always Current",
    description: "Debt, equity, cash and covenants in one model that refreshes the moment your ledgers do",
    visual: {
      title: "Capital Deployment",
      subtitle: "Actual vs. plan across all client programs",
      filter: "Monthly",
      metricLabel: "Total capital deployed",
      metric: "$50M",
      delta: "+6.4% vs plan",
      notice: { title: "Covenant Headroom 1.8x", text: "Above 1.5× threshold · updated 2 min ago" },
    },
  },
  {
    title: "Every Mandate, From Brief to Close",
    description: "Track each mandate, its owner and its next step from the first brief to the final decision",
    visual: {
      title: "Mandate Pipeline",
      subtitle: "Every live mandate by stage",
      filter: "All stages",
      metricLabel: "Active mandates",
      metric: "45",
      delta: "+12 this quarter",
      rows: [["Brief", "9"], ["Analysis", "18"], ["Board review", "12"], ["Close", "6"]],
      notice: { title: "Refinancing moved to board review", text: "Halvorsen Energy · updated 5 min ago" },
    },
  },
  {
    title: "Board Packs That Answer the Hard Questions",
    description: "Scenarios, risks and sources in one pack, ready before the board asks for them",
    visual: {
      title: "Board Materials",
      subtitle: "Packs in preparation this month",
      filter: "Monthly",
      metricLabel: "Board decisions pending",
      metric: "12",
      delta: "4 due soon",
      rows: [["Scenarios tested", "24"], ["Sources cited", "136"], ["Open questions", "3"], ["Packs ready", "8"]],
      notice: { title: "Board pack ready for review", text: "Meridian Holdings · meets 30 Oct" },
    },
  },
  {
    title: "A Secure Data Room You Fully Control",
    description: "Set access by role and mandate, and see who opened every document",
    visual: {
      title: "Data Room",
      subtitle: "Documents and access by mandate",
      filter: "All files",
      metricLabel: "Documents secured",
      metric: "1248",
      delta: "+86 this week",
      rows: [["Financial statements", "412"], ["Debt agreements", "96"], ["Board materials", "183"], ["Models", "57"]],
      notice: { title: "Access request from an auditor", text: "Waiting for your approval" },
    },
  },
];

export default function WorkspaceSection({
  eyebrow = "Built for the CFO Office",
  heading = "One Workspace for Every Capital Decision",
  tabs = TABS,
}) {
  return (
    <section className="py-12 md:py-16 large:py-20">
      <Container>
        <Tabs
          tabs={tabs}
          renderVisual={(visual) => <WorkspaceVisual visual={visual} />}
          intro={
            <div className="flex flex-col items-start gap-6">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[34rem]">{heading}</h2>
            </div>
          }
        />
      </Container>
    </section>
  );
}
