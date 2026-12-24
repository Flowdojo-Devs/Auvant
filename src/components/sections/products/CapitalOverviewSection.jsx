import { Band, Header, PanelItem } from "../scenario/bits";
import s from "../scenario/scenario.module.css";

const MIX = [["Debt", 48, "var(--color-green-dark)"], ["Equity", 32, "var(--color-green)"], ["Retained", 20, "var(--color-ready-bg)"]];
const FACILITIES = [["Term loan A", "$60M", "2029"], ["Senior notes", "$40M", "2031"], ["RCF (drawn)", "$15M", "2028"], ["RCF (undrawn)", "$120M", "2028"]];

/** What is a capital model: three tinted panels, each with one small card. */
export default function CapitalOverviewSection() {
  return (
    <Band>
      <Header eyebrow="What is a capital model?" first="Your whole capital" second="in one place." text="A capital model brings your debt, equity, cash flow and covenants into one live view. It shows where you stand today, what you can afford, and how far you are from every limit." />
      <div className="grid gap-x-3 gap-y-10 large:grid-cols-3" fd-parent="">
        <PanelItem tone="plain" title="Every source of capital." text="Debt, equity and retained earnings side by side, across every entity.">
          <div className={`${s.card} w-full max-w-[15rem] p-4`}>
            <p className={`${s.label} mb-3`}>Capital composition · $240M</p>
            <div className="flex h-7 overflow-hidden rounded-md">
              {MIX.map(([name, share, color]) => <span key={name} className="flex" style={{ flexBasis: `${share}%` }}><span className="flex flex-1 items-center justify-center text-[0.5625rem]" style={{ background: color, color: name === "Retained" ? "var(--color-green-dark)" : "#fff" }}>{share}%</span></span>)}
            </div>
            <p className="mt-3 flex justify-between text-[0.5625rem] uppercase tracking-[0.04em] text-subtle">{MIX.map(([name]) => <span key={name}>{name}</span>)}</p>
          </div>
        </PanelItem>
        <PanelItem tone="cool" title="Every facility, tracked." text="Balances, maturities and pricing, refreshed from your banks and treasury.">
          <div className={`${s.card} w-full max-w-[15rem] p-4`}>
            <p className={`${s.label} mb-3`}>Facilities</p>
            {FACILITIES.map(([name, value, year]) => (
              <p key={name} className="flex items-center justify-between gap-2 border-b border-border py-1.5 text-caption last:border-0"><span className="text-muted">{name}</span><span className="flex items-center gap-2"><b className="font-medium">{value}</b><span className="text-[0.5rem] text-subtle">{year}</span></span></p>
            ))}
          </div>
        </PanelItem>
        <PanelItem tone="warm" title="Every limit, in view." text="See how far each covenant is from its floor before it becomes a problem.">
          <div className="flex w-full max-w-[15rem] flex-col gap-2">
            <div className={`${s.card} flex flex-col gap-2 p-3`}>
              <p className="flex justify-between text-caption"><span className="text-muted">Net debt / EBITDA</span><b className="font-medium">2.0x</b></p>
              <span className="relative flex rounded-full bg-background-secondary"><span data-grow className="block rounded-full bg-green py-[0.1875rem]" style={{ width: "62%", transformOrigin: "left" }} /><i className="absolute inset-y-0 w-px bg-primary/40" style={{ left: "75%" }} /></span>
              <p className="text-[0.5rem] uppercase text-health-text">Floor 1.5x · headroom 2.05x</p>
            </div>
            <div className={`${s.card} ${s.float} flex items-center gap-2 p-3`}><i className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-green text-[0.5rem] text-white">✓</i><p className="text-caption font-medium">All covenants held</p></div>
          </div>
        </PanelItem>
      </div>
    </Band>
  );
}
