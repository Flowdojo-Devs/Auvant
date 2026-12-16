import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import SplitFeature from "@/components/ui/SplitFeature";
import CovenantVisual from "./CovenantVisual";
import WorkspaceVisual from "./WorkspaceVisual";

const CAPITAL = {
  title: "Capital Deployment",
  subtitle: "Actual vs. plan across all client programs",
  filter: "YTD",
  metricLabel: "Total capital deployed",
  metric: "$50M",
  delta: "+6.4% vs plan",
  notice: { icon: "synced", title: "3 Sources Synced", text: "ERP · Treasury · Banking · 2 min ago" },
};

// Props mirror the future Sanity fields.
const FEATURES = [
  {
    variant: "left",
    title: "One live view of capital, not twelve spreadsheets.",
    text: "ERP exports, treasury files and board decks rarely agree. Auvant syncs them into one live capital model, so your team stops reconciling numbers and starts acting on them.",
    points: ["Synced straight from ERP, treasury and banks", "Plan vs. actual on every program, updated daily", "Every metric traces back to its source"],
    visual: <WorkspaceVisual visual={CAPITAL} />,
  },
  {
    variant: "right",
    title: "See the risk before your lenders do.",
    text: "Covenants, leverage and liquidity are monitored around the clock. When a ratio drifts, Auvant flags it with the figures behind it and the options to respond.",
    points: ["Alerts the moment headroom starts to narrow", "Every flag opens the figures behind it", "Every response is reviewed by a partner first"],
    visual: <CovenantVisual />,
  },
];

export default function DataSection({
  eyebrow = "Why Finance Teams Switch",
  heading = "The data is everywhere. The answer shouldn’t take weeks.",
  features = FEATURES,
}) {
  return (
    <section className="bg-background-secondary py-14 md:py-20">
      <Container className="flex flex-col gap-10 large:gap-16">
      <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[49.25rem]">{heading}</h2>
      </div>

      <div className="flex flex-col gap-6 large:gap-10">
        {features.map((feature) => (
          <SplitFeature key={feature.title} {...feature} />
        ))}
      </div>
      </Container>
    </section>
  );
}
