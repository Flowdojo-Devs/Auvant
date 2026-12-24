import s from "../sections/scenario/scenario.module.css";

const MIX = [["Debt", 48, "var(--color-green-dark)"], ["Equity", 32, "var(--color-green)"], ["Retained", 20, "var(--color-ready-bg)"]];
const BARS = [38, 52, 46, 64, 58, 82];
const BEST = "M0 62C30 58 52 50 86 42S140 30 170 22S210 12 240 6";
const BASE = "M0 62C40 60 80 58 120 54S190 48 240 44";

/** Small tinted illustrations shown beside the Product menu, one per product page (illustrative figures). */
function Capital() {
  return (
    <div className={`${s.card} flex w-full max-w-[19rem] flex-col gap-4 p-4`}>
      <p className="flex items-end justify-between"><span className={s.label}>Total capital</span><b className="text-[1.5rem] leading-none font-medium tracking-[-0.02em]">$240M</b></p>
      <div className="flex h-6 overflow-hidden rounded-md">{MIX.map(([name, share, color]) => <span key={name} className="flex items-center justify-center text-[0.5625rem]" style={{ flexBasis: `${share}%`, background: color, color: name === "Retained" ? "var(--color-green-dark)" : "#fff" }}>{share}%</span>)}</div>
      <div className="grid grid-cols-2 gap-2">
        <p className="flex flex-col gap-0.5 rounded-md border border-border p-2"><span className={s.label}>Liquidity</span><b className="font-medium">$48M</b></p>
        <p className="flex flex-col gap-0.5 rounded-md border border-border p-2"><span className={s.label}>Headroom</span><b className="font-medium text-health-text">2.05x</b></p>
      </div>
    </div>
  );
}

function Scenario() {
  return (
    <div className={`${s.card} flex w-full max-w-[19rem] flex-col gap-3 p-4`}>
      <p className={s.label}>Capital plan test</p>
      {[["Base case", "1.80x", false], ["Rates +100 bps", "1.45x", false], ["Refinance 2027 notes", "2.05x", true]].map(([name, value, best]) => (
        <p key={name} className={`flex items-center justify-between rounded-md px-2 py-1.5 text-caption ${best ? "border border-border bg-white font-medium shadow-sm" : ""}`}><span>{name}</span><span className={best ? "text-health-text" : ""}>{value}</span></p>
      ))}
      <svg viewBox="0 0 240 70" preserveAspectRatio="none" className="aspect-[240/50] w-full" fill="none" aria-hidden="true">
        <path d={`${BEST}V70H0Z`} fill="#65a35826" />
        <path d={BASE} stroke="var(--color-neutral-50)" strokeWidth="2" strokeDasharray="4 4" />
        <path d={BEST} stroke="var(--color-green)" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

function Board() {
  return (
    <div className={`${s.card} flex w-full max-w-[19rem] gap-3 p-3`}>
      <div className="flex w-[34%] flex-col gap-1.5 border-r border-border pr-3">
        <p className={s.label}>38 pages</p>
        {["Agenda", "Summary", "Capital", "Covenants"].map((name, i) => <span key={name} className={`rounded px-1.5 py-1 text-[0.5625rem] ${i === 1 ? "border border-border bg-white font-medium shadow-sm" : "text-muted"}`}>{name}</span>)}
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <p className="font-heading text-[1rem] leading-none">Financial summary</p>
        <div className="grid grid-cols-2 gap-1.5">
          {[["Revenue", "$412M"], ["EBITDA", "$96M"]].map(([l, v]) => <p key={l} className="flex flex-col rounded-md border border-border p-1.5"><span className={s.label}>{l}</span><b className="font-medium">{v}</b></p>)}
        </div>
        <span className="flex h-8 items-end gap-1">{BARS.map((h, i) => <i key={i} className={`flex-1 rounded-sm ${i === 5 ? "bg-green" : "bg-neutral-40"}`} style={{ height: `${h}%` }} />)}</span>
      </div>
    </div>
  );
}

function Ai() {
  return (
    <div className={`${s.card} flex w-full max-w-[19rem] flex-col gap-2 p-4`}>
      <p className={s.label}>Ask Auvant</p>
      <p className="self-end rounded-xl rounded-br-sm bg-primary px-2.5 py-1.5 text-caption text-white">What if rates rise 100 bps?</p>
      <p className="rounded-xl rounded-bl-sm bg-background-secondary px-2.5 py-1.5 text-caption text-muted">Headroom falls to 1.45x. Refinancing lifts it to <b className="font-medium text-health-text">2.05x</b>.</p>
      <p className="flex gap-1 text-[0.5rem] uppercase text-health-text"><span className="rounded bg-success-bg px-1.5 py-0.5">ERP</span><span className="rounded bg-success-bg px-1.5 py-0.5">Treasury</span><span className="rounded bg-success-bg px-1.5 py-0.5">Banks</span></p>
    </div>
  );
}

export const PRODUCTS = [
  { title: "Capital Modelling", text: "One live model of your debt, equity, cash and covenants.", href: "/products/capital-modelling", tone: "plain", preview: <Capital /> },
  { title: "Scenario Planning", text: "Test rates, funding and operating changes before you commit.", href: "/products/scenario-planning", tone: "cool", preview: <Scenario /> },
  { title: "Board Materials", text: "Board packs drafted from live numbers, every figure sourced.", href: "/products/board-materials", tone: "warm", preview: <Board /> },
  { title: "Auvant AI", text: "Ask a capital question in plain English and get a sourced answer.", href: "/products/auvant-ai", tone: "cool", preview: <Ai /> },
];
