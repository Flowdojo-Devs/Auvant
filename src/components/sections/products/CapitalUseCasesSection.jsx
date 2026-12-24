"use client";

import Tabs from "@/components/ui/Tabs";
import { Band, Header } from "../scenario/bits";
import s from "../scenario/scenario.module.css";

const CASES = [
  { name: "Debt management", text: "Track maturities, pricing and headroom across every facility in one view.", url: "debt", kicker: "Debt", title: "Refinancing window", sub: "$40M senior notes · 2031", a: 45, b: 82, metric: "Avg. cost", value: "6.2%" },
  { name: "Equity planning", text: "See how new equity, dividends and buybacks change your capital mix.", url: "equity", kicker: "Equity", title: "Capital mix", sub: "Debt 48% · Equity 32%", a: 60, b: 72, metric: "Equity", value: "$77M" },
  { name: "Cash and liquidity", text: "A rolling 12-month cash view across every entity and currency.", url: "liquidity", kicker: "Liquidity", title: "Minimum liquidity", sub: "Floor $30M · forecast $48M", a: 50, b: 80, metric: "Cash", value: "$48M" },
  { name: "Covenant monitoring", text: "Know how far each covenant is from its floor, before your lenders ask.", url: "covenants", kicker: "Covenants", title: "Net debt / EBITDA", sub: "Floor 1.5x · actual 2.0x", a: 55, b: 90, metric: "Headroom", value: "2.05x" },
  { name: "Group reporting", text: "Consistent numbers for the board, lenders and investors, from one model.", url: "reporting", kicker: "Reporting", title: "Quarterly position", sub: "6 entities · 4 currencies", a: 65, b: 94, metric: "Tie-out", value: "100%" },
];

function CaseCard({ item }) {
  return (
    <div className="relative w-full max-w-[26rem]">
      <div className={`${s.card} flex flex-col gap-4 p-5`}>
        <p className="flex items-center justify-between text-caption text-muted"><span>{item.url}.auvant.com</span><span className="flex items-center gap-1 rounded-full bg-success-bg px-2 py-0.5 text-[0.625rem] text-health-text"><i className="inline-block h-1.5 w-1.5 rounded-full bg-green" />Live</span></p>
        <div className="flex flex-col gap-1 border-b border-border pb-4"><p className={s.label}>{item.kicker}</p><p className="heading-h4">{item.title}</p><p className="text-body text-muted">{item.sub}</p></div>
        <div className="flex flex-col gap-2">
          {[["Before", item.a, "var(--color-neutral-40)"], ["With Auvant", item.b, "var(--color-green)"]].map(([label, w, color]) => (
            <div key={label} className="flex items-center gap-3 text-caption"><span className="w-20 text-muted">{label}</span><span className="flex flex-1 rounded-full bg-background-secondary"><span data-grow className="block rounded-full py-[0.1875rem]" style={{ width: `${w}%`, background: color, transformOrigin: "left" }} /></span></div>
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
export default function CapitalUseCasesSection() {
  const tabs = CASES.map((item) => ({ title: item.name, description: item.text, visual: item }));
  return (
    <Band>
      <Header eyebrow="Use cases" first="One model for" second="every capital question." text="From a refinancing to a covenant check, your team answers it from the same live numbers." />
      <Tabs tabs={tabs} stageClassName="min-h-[26rem]" renderVisual={(item) => <CaseCard item={item} />} />
    </Band>
  );
}
