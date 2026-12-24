import Button from "@/components/ui/Button";
import { Band, Header } from "../scenario/bits";
import CapitalGrowth from "./CapitalGrowth";

/** One live model: debt, equity and cash feeding a single capital view (animated illustration). */
export default function CapitalImpactSection() {
  return (
    <Band tone="grey">
      <Header eyebrow="One live model" first="See your whole position" second="in one picture." text="Debt, equity and cash sit in one model that updates as your systems do. Watch total capital, headroom and liquidity move together, instead of piecing them from separate files.">
        <Button text="Book a Demo" link="/contact" />
      </Header>
      <div className="overflow-hidden rounded-xl" fd-parent="" fd-self="">
        <CapitalGrowth />
      </div>
    </Band>
  );
}
