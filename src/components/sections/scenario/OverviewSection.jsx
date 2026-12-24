"use client";

import { useState } from "react";
import { Band, Header, PanelItem } from "./bits";
import s from "./scenario.module.css";

const GOALS = ["Covenant headroom", "Liquidity", "Leverage", "Cost of debt"];

/** What is scenario planning: header, then three tinted panels with small live cards. */
export default function OverviewSection() {
  const [goal, setGoal] = useState(GOALS[0]);
  return (
    <Band>
      <Header eyebrow="Product overview" first="What is" second="scenario planning?" text="Scenario planning tests how your capital behaves under different decisions and conditions. Instead of one forecast, you compare cases side by side, measured against the outcome your business cares about. Your team sets the goals and approves every recommendation." />
      <div className="grid gap-x-3 gap-y-10 large:grid-cols-3" fd-parent="">
        <PanelItem tone="plain" title="Optimise for what matters." text="Measure every case against headroom, liquidity and cost of debt, not just one forecast.">
          <div className={`${s.card} w-full max-w-[17rem] p-3`}>
            <p className={`${s.label} mb-2`}>Primary goal</p>
            <div className="flex flex-col gap-1">
              {GOALS.map((item) => (
                <button key={item} type="button" onClick={() => setGoal(item)} aria-pressed={goal === item}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-caption transition-colors ${goal === item ? "border border-border bg-white font-medium text-primary shadow-sm" : "text-muted"}`}>
                  <i className={`inline-flex h-3 w-3 flex-none items-center justify-center rounded-full border text-[0.5rem] ${goal === item ? "border-green bg-green text-white" : "border-neutral-40"}`}>{goal === item ? "✓" : ""}</i>
                  {item}
                </button>
              ))}
            </div>
            <p className={`${s.label} mt-3 mb-1.5 border-t border-border pt-3`}>Guardrails</p>
            <p className="flex gap-1.5">{["Rating", "Minimum cash"].map((g) => <span key={g} className="rounded bg-background-secondary px-1.5 py-0.5 text-[0.625rem] text-muted">{g}</span>)}</p>
          </div>
        </PanelItem>

        <PanelItem tone="cool" title="Back the strongest case." text="Move more of your funding plan to the case that holds up best as the results come in.">
          <div className={`${s.card} w-full max-w-[19rem] p-4`}>
            <p className={`${s.label} mb-3 flex justify-between`}><span>Funding allocation</span><span className="text-health-text">Auto</span></p>
            {[["Base case", "2.0x", 17, "var(--color-neutral-40)"], ["Refinance 2027 notes", "2.3x", 66, "var(--color-green)"], ["Equity raise", "2.1x", 17, "var(--color-neutral-40)"]].map(([name, value, share, color]) => (
              <div key={name} className="mb-3 flex flex-col gap-1">
                <p className="flex justify-between text-caption"><span className={share === 66 ? "font-medium" : "text-muted"}>{name}</span><span className="text-[0.625rem] text-subtle">{value} · {share}%</span></p>
                <span className="flex rounded-full bg-background-secondary"><span data-grow className="block rounded-full py-[0.1875rem]" style={{ width: `${share}%`, background: color, transformOrigin: "left" }} /></span>
              </div>
            ))}
          </div>
        </PanelItem>

        <PanelItem tone="warm" title="Grow from the position you have." text="Get more headroom from the capital you already hold before you raise more.">
          <div className="flex w-full max-w-[19rem] flex-col gap-3">
            {[["Capital", "$240M", "Same capital", null], ["Liquidity", "$231M", "", "+18%"]].map(([label, value, tag, delta]) => (
              <div key={label} className={`${s.card} flex items-center justify-between gap-3 p-4`}>
                <div className="flex flex-col gap-1.5"><p className={s.label}>{label} {tag && <span className="ml-1 rounded bg-background-secondary px-1 normal-case">{tag}</span>}{delta && <span className="ml-1 rounded bg-success-bg px-1 text-health-text">{delta}</span>}</p><p className="text-[1.5rem] leading-none font-medium tracking-[-0.02em]"><span data-count>{value}</span></p></div>
                <svg viewBox="0 0 60 24" className="w-1/3" fill="none" aria-hidden="true"><path d={label === "Capital" ? "M0 14c8-3 12 3 22 0s14-3 24-1 10 1 14 0" : "M0 20c10 0 12-6 22-5s12-8 22-9 12-3 16-4"} className={`${s.line} ${s.best}`} pathLength="1" /></svg>
              </div>
            ))}
          </div>
        </PanelItem>
      </div>
    </Band>
  );
}
