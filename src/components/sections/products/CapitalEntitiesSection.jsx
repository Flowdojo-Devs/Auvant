import Button from "@/components/ui/Button";
import { Band, Header, Points } from "../scenario/bits";
import Globe from "../scenario/Globe";
import s from "../scenario/scenario.module.css";

const POINTS = [
  { title: "See each entity", text: "Every legal entity with its own debt, cash and headroom.", icon: "person" },
  { title: "Handle every currency", text: "Balances translated at the rates you choose, with exposure shown.", icon: "grid" },
  { title: "Roll up to the group", text: "Totals that reconcile from entity to group, every time.", icon: "chart" },
];

/** Dark band: a rotating globe with two entity cards, and three points below. */
export default function CapitalEntitiesSection() {
  return (
    <Band tone="dark">
      <Header dark eyebrow="Entities and currencies" first="One group." second="Every entity in view." text="Capital sits in many places. Auvant keeps each entity, currency and facility in one model, then rolls it up so the group number always matches the detail.">
        <Button text="Learn more" link="/platform" variant="secondary" caret />
      </Header>
      <div className="relative min-h-[26rem] overflow-hidden" fd-parent="" fd-self="" role="img" aria-label="Two entities, EMEA and Americas, with their liquidity">
        <Globe className="absolute inset-0" />
        <div className={`${s.card} ${s.float} absolute top-[14%] right-[8%] w-[46%] max-w-[13rem] p-3 text-primary small:right-[18%]`}>
          <p className={s.label}>Entity · Americas</p><p className="my-1 text-[1.75rem] leading-none font-medium tracking-[-0.02em]">$112M</p><span className="rounded bg-success-bg px-1.5 py-0.5 text-[0.5625rem] text-health-text">Liquidity · Healthy</span>
        </div>
        <div className={`${s.card} ${s.float} absolute bottom-[8%] left-[8%] w-[46%] max-w-[13rem] p-3 text-primary small:left-[34%]`} style={{ animationDelay: "-3s" }}>
          <p className={s.label}>Entity · EMEA</p><p className="my-1 text-[1.75rem] leading-none font-medium tracking-[-0.02em]">$86M</p><span className="rounded bg-[#d5e6f5] px-1.5 py-0.5 text-[0.5625rem] text-primary">Liquidity · 3 currencies</span>
        </div>
      </div>
      <Points items={POINTS} />
    </Band>
  );
}
