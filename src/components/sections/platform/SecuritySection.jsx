import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import SecurityStage from "./SecurityStage";

// order: top left, bottom left, top right, bottom right
const ITEMS = [
  { icon: "plug", title: "Encrypted end-to-end", text: "Encrypted in transit and at rest, with keys managed separately for each client" },
  { icon: "ai", title: "Private AI", text: "Your data never trains shared models, and every answer stays inside your workspace" },
  { icon: "key", title: "Access by role", text: "Board, partner and analyst permissions, set mandate by mandate" },
  { icon: "audit", title: "Full audit trail", text: "Every view, edit and export is logged by user and time" },
];

export default function SecuritySection({
  eyebrow = "Security & Compliance",
  heading = "Board-level confidentiality,\nbuilt in from day one.",
  items = ITEMS,
}) {
  return (
    <section id="security" className="py-12 md:py-16 large:py-20">
      <Container className="flex flex-col gap-10 large:gap-16">
        <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2 md:whitespace-pre-line">{heading}</h2>
        </div>
        <SecurityStage items={items} />
      </Container>
    </section>
  );
}
