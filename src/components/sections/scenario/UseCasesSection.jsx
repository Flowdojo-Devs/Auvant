"use client";

import Tabs from "@/components/ui/Tabs";
import { Band, Header } from "./bits";
import s from "./scenario.module.css";

const CASES = [
  { name: "Refinancing", text: "Help treasurers choose with confidence. Compare cost, maturity and headroom before you go to lenders.", tone: "warm", title: "5-year senior notes", sub: "Refinance 2027 notes · 6.2%", metric: "Headroom", value: "+14%", a: 38, b: 78 },
  { name: "Covenant monitoring", text: "See headroom move before it becomes a breach, and know which covenant breaks first.", tone: "cool", title: "Leverage covenant", sub: "Net debt / EBITDA · 2.1x of 3.5x", metric: "Headroom", value: "-0.2x", a: 70, b: 52 },
  { name: "M&A funding", text: "Model how a deal changes leverage and liquidity, and the funding mix that keeps you in range.", tone: "plain", title: "Acquisition of Northwind", sub: "Debt and equity mix · 2.6x pro forma", metric: "Leverage", value: "+0.5x", a: 44, b: 66 },
  { name: "Capital allocation", text: "Compare buybacks, capex and debt paydown on what each one does for your position.", tone: "cool", title: "Free cash after plan", sub: "Debt paydown · capex · buyback", metric: "Free cash", value: "+$6M", a: 40, b: 70 },
  { name: "Liquidity planning", text: "A 12-month cash view across every entity, with the stress cases that matter.", tone: "warm", title: "Minimum liquidity", sub: "Revenue -5% · $31M in Q3", metric: "Cash", value: "$31M", a: 58, b: 46 },
];

function CaseCard({ item }) {
  return (
    <div className="relative w-full max-w-[26rem]">
      <div className={`${s.card} flex flex-col gap-4 p-5`}>
        <p className="flex items-center justify-between text-caption text-muted"><span>{item.name.toLowerCase().replace(/ /g, "-")}.auvant.com/case</span><span className="flex items-center gap-1 rounded-full bg-success-bg px-2 py-0.5 text-[0.625rem] text-health-text"><i className="inline-block h-1.5 w-1.5 rounded-full bg-green" />Case B</span></p>
        <div className="flex flex-col gap-1 border-b border-border pb-4"><p className={s.label}>{item.name}</p><p className="heading-h4">{item.title}</p><p className="text-body text-muted">{item.sub}</p></div>
        <div className="flex flex-col gap-2">
          {[["Base", item.a, "var(--color-neutral-40)"], ["Case B", item.b, "var(--color-green)"]].map(([label, w, color]) => (
            <div key={label} className="flex items-center gap-3 text-caption"><span className="w-12 text-muted">{label}</span><span className="flex flex-1 rounded-full bg-background-secondary"><span data-grow className="block rounded-full py-[0.1875rem]" style={{ width: `${w}%`, background: color, transformOrigin: "left" }} /></span></div>
          ))}
        </div>
      </div>
      <div className={`${s.card} ${s.float} absolute -right-3 -bottom-8 w-[55%] max-w-[11rem] p-3`}>
        <p className={s.label}>{item.metric}</p><p className="text-[1.5rem] leading-none font-medium tracking-[-0.02em]">{item.value}</p>
      </div>
    </div>
  );
}

/** Use cases in the site's auto tabs: the next one opens every few seconds while on screen. */
export default function UseCasesSection() {
  const tabs = CASES.map((item) => ({ title: item.name, description: item.text, visual: item }));
  return (
    <Band>
      <Header eyebrow="Use cases" first="We're in the business of" second="growing your confidence." text="From refinancing and covenants to M&A and liquidity, Auvant helps finance teams in every sector make the call with the numbers in front of them." />
      <Tabs tabs={tabs} stageClassName="min-h-[26rem]" renderVisual={(item) => <CaseCard item={item} />} />
    </Band>
  );
}
