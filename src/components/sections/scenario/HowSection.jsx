import { Band, Header, PanelItem } from "./bits";
import s from "./scenario.module.css";

const Row = ({ a, b, ok }) => <p className="flex items-center justify-between gap-3 border-b border-border py-1.5 text-caption last:border-0"><span className="text-[0.5625rem] uppercase tracking-[0.04em] text-subtle">{a}</span><span className={ok ? "font-medium text-health-text" : "font-medium"}>{b}</span></p>;
const Check = ({ children, ok = true }) => <p className="flex items-center gap-2 rounded-md border border-border bg-white px-2 py-1.5 text-caption"><i className={`inline-flex h-3.5 w-3.5 flex-none items-center justify-center rounded-full text-[0.5rem] ${ok ? "bg-green text-white" : "border border-neutral-40"}`}>{ok ? "✓" : ""}</i>{children}</p>;

const STEPS = [
  { tone: "plain", n: "01", title: "Define the goal", text: "Agree whether the outcome is headroom, liquidity, leverage or cost of debt.", body: <div className={`${s.card} w-full max-w-[14rem] p-3`}><p className={`${s.label} mb-1`}>Goal definition</p><Row a="Outcome" b="Headroom" /><Row a="Window" b="12 months" /><Row a="Guardrail" b="Rating" /><p className="mt-2 flex items-center gap-1.5 text-[0.5625rem] text-muted"><i className="inline-block h-2.5 w-2.5 rounded-full bg-green" />Agreed before launch</p></div> },
  { tone: "cool", n: "02", title: "Check the data", text: "Confirm how your systems feed the model and which outcomes can be observed.", body: <div className={`${s.card} flex w-full max-w-[14rem] flex-col gap-1.5 p-3`}><p className={s.label}>Data check</p><Check>erp_balances</Check><Check>treasury_cash</Check><Check>bank_facilities</Check><Check ok={false}>forecast_revenue · proxy</Check></div> },
  { tone: "warm", n: "03", title: "Build and review", text: "Build the cases, complete the checks and get your team's approval first.", body: <div className="flex w-full max-w-[14rem] flex-col items-center gap-2"><div className="grid w-full grid-cols-2 gap-2"><div className={`${s.card} flex flex-col gap-1.5 p-2`}><span className="h-8 rounded bg-background-secondary" /><span className="h-1 rounded bg-neutral-30" /></div><div className={`${s.card} flex flex-col gap-1.5 border-green p-2`}><span className="h-8 rounded bg-ready-bg" /><span className="h-1 rounded bg-neutral-30" /><span className="text-[0.5rem] text-health-text">+ REFINANCE</span></div></div><Check>Approved for the board</Check></div> },
  { tone: "cool", n: "04", title: "Evaluate and act", text: "Review the result and guardrails, then back the strongest case or learn from the next.", body: <div className={`${s.card} w-full max-w-[14rem] p-3`}><p className={`${s.label} mb-2`}>Result · 12 months</p><Row a="Base" b="1.80x" /><Row a="Refinance" b="2.05x" ok /><p className="mt-2 flex justify-between text-[0.5rem] uppercase text-health-text"><span className="rounded bg-success-bg px-1">Keep: Refinance</span><span>Guardrails held</span></p></div> },
];

/** How it works: four panels with numbered steps, then a "getting started" card. */
export default function HowSection() {
  return (
    <Band tone="grey">
      <Header eyebrow="How it works" first="Choose the outcome" second="before choosing a case." text="Decide what a good result is worth before the work starts. Auvant's models and senior partners help define the measure, confirm the data, build the cases and read the result with your team." />
      <div className="grid gap-x-3 gap-y-10 small:grid-cols-2 large:grid-cols-4" fd-parent="">
        {STEPS.map((step) => (
          <div key={step.n} className="flex flex-col gap-5">
            <div className={`${s.panel} min-h-[13rem]`} data-tone={step.tone}>{step.body}</div>
            <div className="flex flex-col gap-2"><p className="text-caption text-subtle">{step.n}</p><h3 className="heading-h5">{step.title}</h3><p className="max-w-[16rem] text-body text-muted">{step.text}</p></div>
          </div>
        ))}
      </div>
      <div className="grid gap-8 rounded-xl border border-border bg-white p-6 large:grid-cols-2 large:gap-20 large:p-10" fd-parent="">
        <div className="flex flex-col gap-3"><p className={s.label}>Getting started</p><h3 className="heading-h4">Start with how your numbers are recorded today.</h3><p className="max-w-[28rem] text-body text-muted">Share your ERP, treasury and bank set-up and the models you already use. Together, confirm which figures and outcomes can be measured before agreeing the first scenario.</p></div>
        <div className="flex flex-col gap-3"><p className={s.label}>A note on measurement</p><p className="max-w-[30rem] text-body text-muted">A forecast is useful, but it is not a booked figure. Agree the primary measure, the source, the window and the guardrails up front. Where actuals support it, review headroom alongside cost of debt and liquidity. A result without enough evidence stays inconclusive.</p></div>
      </div>
    </Band>
  );
}
