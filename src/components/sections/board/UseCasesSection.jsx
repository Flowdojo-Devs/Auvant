"use client";

import Tabs from "@/components/ui/Tabs";
import { Band, Header } from "../scenario/bits";
import s from "../scenario/scenario.module.css";

const CASES = [
  { name: "Quarterly board pack", text: "A consistent pack every quarter, drafted from live numbers and ready days earlier.", url: "q3-board-pack", kicker: "Quarterly pack", title: "Q3 financial review", sub: "38 pages · 214 figures · 9 directors", a: 55, b: 92, metric: "Prep time", value: "−9 days" },
  { name: "Refinancing approval", text: "Put the options, the cost and the covenant impact in front of the board in one page.", url: "refinancing-paper", kicker: "Decision paper", title: "Refinance 2027 notes", sub: "5-year senior notes · 6.2%", a: 40, b: 78, metric: "Headroom", value: "+14%" },
  { name: "Audit committee", text: "Give the committee the controls, reconciliations and open items it asks for.", url: "audit-committee", kicker: "Audit committee", title: "Close and controls", sub: "12 reconciliations · 0 open", a: 70, b: 96, metric: "Tie-out", value: "100%" },
  { name: "Lender update", text: "Send lenders covenant calculations that match what the board saw.", url: "lender-update", kicker: "Lender update", title: "Covenant compliance", sub: "Net debt / EBITDA · 2.0x", a: 50, b: 84, metric: "Floor", value: "1.5x" },
  { name: "Investor update", text: "Turn the same numbers into a clear update for shareholders and sponsors.", url: "investor-update", kicker: "Investor update", title: "Quarter in review", sub: "Revenue $412M · EBITDA $96M", a: 48, b: 74, metric: "vs plan", value: "+6.8%" },
];

function CaseCard({ item }) {
  return (
    <div className="relative w-full max-w-[26rem]">
      <div className={`${s.card} flex flex-col gap-4 p-5`}>
        <p className="flex items-center justify-between text-caption text-muted"><span>{item.url}.auvant.com</span><span className="flex items-center gap-1 rounded-full bg-success-bg px-2 py-0.5 text-[0.625rem] text-health-text"><i className="inline-block h-1.5 w-1.5 rounded-full bg-green" />Approved</span></p>
        <div className="flex flex-col gap-1 border-b border-border pb-4"><p className={s.label}>{item.kicker}</p><p className="heading-h4">{item.title}</p><p className="text-body text-muted">{item.sub}</p></div>
        <div className="flex flex-col gap-2">
          {[["Last pack", item.a, "var(--color-neutral-40)"], ["This pack", item.b, "var(--color-green)"]].map(([label, w, color]) => (
            <div key={label} className="flex items-center gap-3 text-caption"><span className="w-16 text-muted">{label}</span><span className="flex flex-1 rounded-full bg-background-secondary"><span data-grow className="block rounded-full py-[0.1875rem]" style={{ width: `${w}%`, background: color, transformOrigin: "left" }} /></span></div>
          ))}
        </div>
      </div>
      <div className={`${s.card} ${s.float} absolute -right-3 -bottom-8 w-[55%] max-w-[11rem] p-3`}>
        <p className={s.label}>{item.metric}</p><p className="text-[1.5rem] leading-none font-medium tracking-[-0.02em]">{item.value}</p>
      </div>
    </div>
  );
}

/** Use cases in the site's auto tabs. */
export default function UseCasesSection() {
  const tabs = CASES.map((item) => ({ title: item.name, description: item.text, visual: item }));
  return (
    <Band>
      <Header eyebrow="Use cases" first="One source of numbers." second="Every audience covered." text="From the quarterly pack to a lender update, Auvant keeps every document you send consistent with the one before it." />
      <Tabs tabs={tabs} stageClassName="min-h-[26rem]" renderVisual={(item) => <CaseCard item={item} />} />
    </Band>
  );
}
