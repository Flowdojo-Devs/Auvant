import Eyebrow from "@/components/ui/Eyebrow";
import { Band } from "../scenario/bits";
import s from "../scenario/scenario.module.css";

const ITEMS = [["Debt and equity", "Reconciled", 100, "bg-green", "text-health-text"], ["Covenant calculations", "In review", 72, "bg-white/30", "text-white/60"], ["Liquidity forecast", "Refreshing", 45, "bg-green", "text-ready-bg"]];

/** Dark band: what your team owns (left card) and what Auvant keeps current (three cards). */
export default function CapitalReviewSection() {
  return (
    <Band tone="dark">
      <div className="grid items-center gap-12 large:grid-cols-2 large:gap-20" fd-parent="">
        <div className="flex flex-col items-start gap-6">
          <Eyebrow tone="light" className={`${s.mono} text-white/60`}>Modelling and judgement</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[30rem] text-white">Always current.<br /><span className={s.accent}>Always reviewed.</span></h2>
          <p className="max-w-[26rem] text-large text-white/70">Auvant keeps the model up to date as your systems change. A senior partner reviews what it finds, so your team acts on numbers it can trust.</p>
          <ul className="flex flex-col gap-3 text-large text-white/70"><li className="flex gap-3"><span className="text-white/40">+</span>Auvant keeps the model live.</li><li className="flex gap-3"><span className="text-white/40">+</span>Your team makes the call.</li></ul>
        </div>
        <div className={`${s.panel} p-5 small:p-6`} data-tone="dark" role="img" aria-label="Model rules set by your team, and three model checks Auvant keeps current">
          <div className="grid w-full gap-4 small:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className={`${s.dark} flex flex-col gap-3 p-4`}>
              <p className="text-[0.5625rem] uppercase tracking-[0.06em] text-white/50">Model rules</p>
              <p className="text-body font-medium">Set by your team</p>
              {[["Reporting currency", "USD"], ["Covenant floor", "Net debt / EBITDA 1.5x"], ["Refresh", "Daily, 06:00"], ["Reviewers", "CFO · Partner"]].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-0.5 border-t border-white/10 pt-2"><p className="text-[0.5rem] uppercase tracking-[0.06em] text-white/40">{k}</p><p className="text-caption">{v}</p></div>
              ))}
              <p className="mt-2 text-[0.5rem] uppercase tracking-[0.06em] text-white/40">Approves every change</p>
            </div>
            <div className="flex flex-col gap-3">
              {ITEMS.map(([name, status, w, bar, tone]) => (
                <div key={name} className={`${s.dark} flex flex-col gap-2 p-3`}>
                  <p className="flex items-center justify-between text-caption font-medium"><span>{name}</span><span className={`text-[0.5rem] uppercase ${tone}`}>{status}</span></p>
                  <p className="text-[0.5rem] uppercase tracking-[0.06em] text-white/40">Kept current by Auvant</p>
                  <span className="flex rounded-full bg-white/10"><span data-grow className={`block rounded-full py-[0.1875rem] ${bar}`} style={{ width: `${w}%`, transformOrigin: "left" }} /></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Band>
  );
}
