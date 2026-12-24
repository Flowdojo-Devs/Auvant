import Button from "@/components/ui/Button";
import { Band, Header } from "../scenario/bits";
import BoardGrowth from "./BoardGrowth";

/** Impact: three source documents feeding a rising chart (supplied SVG, animated). */
export default function ImpactSection() {
  return (
    <Band tone="grey">
      <Header eyebrow="Impact" first="Turn the quarter" second="into a decision." text="Give directors the answer first and the detail second. Each page leads with what changed, what it means and what you need them to approve.">
        <Button text="Book a Demo" link="/contact" />
      </Header>
      <div className="overflow-hidden rounded-xl" fd-parent="" fd-self="">
        <BoardGrowth />
      </div>
    </Band>
  );
}
