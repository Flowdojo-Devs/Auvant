"use client";

import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import WorkspaceCard from "./WorkspaceCards";
import WorkspaceVisual from "./WorkspaceVisual";
import Tabs from "@/components/ui/Tabs";

// Tab 01 is the chart in WorkspaceVisual; tabs 02-04 are the cards in WorkspaceCards (Figma 156:5935, 156:6176, 156:6389).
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
    description: "Every refinancing, sale and review in one pipeline, from first brief to signed close.",
    visual: { card: "pipeline" },
  },
  {
    title: "Board Packs That Answer the Hard Questions",
    description: "Scenarios, risks and sources in one pack, ready before the board asks for them",
    visual: { card: "pack" },
  },
  {
    title: "A Secure Data Room You Fully Control",
    description: "Set access by role and mandate, and see who opened every document",
    visual: { card: "room" },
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
          renderVisual={(visual) => (visual.card ? <WorkspaceCard kind={visual.card} /> : <WorkspaceVisual visual={visual} />)}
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
