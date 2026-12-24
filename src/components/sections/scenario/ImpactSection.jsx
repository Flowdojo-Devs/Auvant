import Button from "@/components/ui/Button";
import { Band, Header } from "./bits";
import RefinancingTest from "./RefinancingTest";

/** Impact: the refinancing test dashboard (supplied SVG, animated). */
export default function ImpactSection() {
  return (
    <Band tone="grey">
      <Header eyebrow="Impact" first="Turn what-ifs" second="into decisions." text="See what every change is worth. Compare scenarios by covenant headroom and cost of capital, learn which actions strengthen your position, and carry those insights into the next decision.">
        <Button text="Book a Demo" link="/contact" />
      </Header>
      <div className="overflow-hidden rounded-xl" fd-parent="" fd-self="">
        <RefinancingTest />
      </div>
    </Band>
  );
}
