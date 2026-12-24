import { Band, Header } from "../scenario/bits";
import s from "../scenario/scenario.module.css";

const Row = ({ a, b, ok }) => <p className="flex items-center justify-between gap-3 border-b border-border py-1.5 text-caption last:border-0"><span className="text-[0.5625rem] uppercase tracking-[0.04em] text-subtle">{a}</span><span className={ok ? "font-medium text-health-text" : "font-medium"}>{b}</span></p>;
const Check = ({ children, ok = true }) => <p className="flex items-center gap-2 rounded-md border border-border bg-white px-2 py-1.5 text-caption"><i className={`inline-flex h-3.5 w-3.5 flex-none items-center justify-center rounded-full text-[0.5rem] ${ok ? "bg-green text-white" : "border border-neutral-40"}`}>{ok ? "✓" : ""}</i>{children}</p>;

const STEPS = [
  { tone: "plain", n: "01", title: "Connect your systems", text: "Link your ERP, treasury system and banks with read-only access.", body: <div className={`${s.card} flex w-full max-w-[14rem] flex-col gap-1.5 p-3`}><p className={s.label}>Connections</p><Check>ERP · ledger</Check><Check>Treasury · cash</Check><Check>Banks · facilities</Check><Check ok={false}>Model · importing</Check></div> },
  { tone: "cool", n: "02", title: "Map entities and facilities", text: "Auvant assigns every balance to its entity, currency and instrument.", body: <div className={`${s.card} w-full max-w-[14rem] p-3`}><p className={`${s.label} mb-1`}>Entities</p><Row a="Entities" b="6" /><Row a="Currencies" b="4" /><Row a="Facilities" b="9" /><p className="mt-2 flex items-center gap-1.5 text-[0.5625rem] text-muted"><i className="inline-block h-2.5 w-2.5 rounded-full bg-green" />All balances mapped</p></div> },
  { tone: "warm", n: "03", title: "Review the first position", text: "Your team and a senior partner check the model against your own records.", body: <div className="flex w-full max-w-[14rem] flex-col items-center gap-2"><div className="grid w-full grid-cols-2 gap-2"><div className={`${s.card} flex flex-col gap-1.5 p-2`}><span className="h-8 rounded bg-background-secondary" /><span className="h-1 rounded bg-neutral-30" /><span className="text-[0.5rem] text-subtle">YOUR RECORDS</span></div><div className={`${s.card} flex flex-col gap-1.5 border-green p-2`}><span className="h-8 rounded bg-ready-bg" /><span className="h-1 rounded bg-neutral-30" /><span className="text-[0.5rem] text-health-text">AUVANT MODEL</span></div></div><Check>Reconciled to $0</Check></div> },
  { tone: "cool", n: "04", title: "Monitor and decide", text: "The model refreshes as your systems do, and flags changes that matter.", body: <div className={`${s.card} w-full max-w-[14rem] p-3`}><p className={`${s.label} mb-2`}>Today · live</p><Row a="Headroom" b="2.05x" ok /><Row a="Liquidity" b="$48M" /><p className="mt-2 flex justify-between text-[0.5rem] uppercase text-health-text"><span className="rounded bg-success-bg px-1">All limits held</span><span>1 alert</span></p></div> },
];

/** How it works: four panels with numbered steps, then a "getting started" card. */
export default function CapitalHowSection() {
  return (
    <Band tone="grey">
      <Header eyebrow="How it works" first="From your systems" second="to a live position." text="Auvant does the connecting, mapping and reconciling. Your team keeps the questions and the decisions." />
      <div className="grid gap-x-3 gap-y-10 small:grid-cols-2 large:grid-cols-4" fd-parent="">
        {STEPS.map((step) => (
          <div key={step.n} className="flex flex-col gap-5">
            <div className={`${s.panel} min-h-[13rem]`} data-tone={step.tone}>{step.body}</div>
            <div className="flex flex-col gap-2"><p className="text-caption text-subtle">{step.n}</p><h3 className="heading-h5">{step.title}</h3><p className="max-w-[16rem] text-body text-muted">{step.text}</p></div>
          </div>
        ))}
      </div>
    </Band>
  );
}
