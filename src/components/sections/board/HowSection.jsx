import { Band, Header } from "../scenario/bits";
import s from "../scenario/scenario.module.css";

const Row = ({ a, b, ok }) => <p className="flex items-center justify-between gap-3 border-b border-border py-1.5 text-caption last:border-0"><span className="text-[0.5625rem] uppercase tracking-[0.04em] text-subtle">{a}</span><span className={ok ? "font-medium text-health-text" : "font-medium"}>{b}</span></p>;
const Check = ({ children, ok = true }) => <p className="flex items-center gap-2 rounded-md border border-border bg-white px-2 py-1.5 text-caption"><i className={`inline-flex h-3.5 w-3.5 flex-none items-center justify-center rounded-full text-[0.5rem] ${ok ? "bg-green text-white" : "border border-neutral-40"}`}>{ok ? "✓" : ""}</i>{children}</p>;

const STEPS = [
  { tone: "plain", n: "01", title: "Agree the agenda", text: "Confirm the pages, the measures and the deadline with your CFO and company secretary.", body: <div className={`${s.card} w-full max-w-[14rem] p-3`}><p className={`${s.label} mb-1`}>Pack set-up</p><Row a="Meeting" b="Q3 board" /><Row a="Pages" b="38" /><Row a="Due" b="5 days before" /><p className="mt-2 flex items-center gap-1.5 text-[0.5625rem] text-muted"><i className="inline-block h-2.5 w-2.5 rounded-full bg-green" />Agreed with the CFO</p></div> },
  { tone: "cool", n: "02", title: "Pull in the numbers", text: "Auvant reads your ERP, treasury and banks, and ties each figure to where it came from.", body: <div className={`${s.card} flex w-full max-w-[14rem] flex-col gap-1.5 p-3`}><p className={s.label}>Sources</p><Check>erp_trial_balance</Check><Check>treasury_cash</Check><Check>bank_facilities</Check><Check ok={false}>board_forecast · refreshing</Check></div> },
  { tone: "warm", n: "03", title: "Draft and review", text: "Auvant writes the first draft. Your team and a senior partner edit and approve it.", body: <div className="flex w-full max-w-[14rem] flex-col items-center gap-2"><div className="grid w-full grid-cols-2 gap-2"><div className={`${s.card} flex flex-col gap-1.5 p-2`}><span className="h-8 rounded bg-background-secondary" /><span className="h-1 rounded bg-neutral-30" /><span className="text-[0.5rem] text-subtle">DRAFT 3</span></div><div className={`${s.card} flex flex-col gap-1.5 border-green p-2`}><span className="h-8 rounded bg-ready-bg" /><span className="h-1 rounded bg-neutral-30" /><span className="text-[0.5rem] text-health-text">DRAFT 4</span></div></div><Check>Approved by CFO</Check></div> },
  { tone: "cool", n: "04", title: "Send and follow up", text: "Release the pack to directors, then keep questions and actions in one place.", body: <div className={`${s.card} w-full max-w-[14rem] p-3`}><p className={`${s.label} mb-2`}>Released · 5 days before</p><Row a="Directors" b="9 of 9 opened" ok /><Row a="Questions" b="4 answered" /><p className="mt-2 flex justify-between text-[0.5rem] uppercase text-health-text"><span className="rounded bg-success-bg px-1">Ready to present</span><span>Actions logged</span></p></div> },
];

/** How it works: four panels with numbered steps, then a "getting started" card. */
export default function HowSection() {
  return (
    <Band tone="grey">
      <Header eyebrow="How it works" first="From numbers" second="to a finished pack." text="Auvant handles the gathering, checking and drafting. Your team keeps the story, the judgement and the final say." />
      <div className="grid gap-x-3 gap-y-10 small:grid-cols-2 large:grid-cols-4" fd-parent="">
        {STEPS.map((step) => (
          <div key={step.n} className="flex flex-col gap-5">
            <div className={`${s.panel} min-h-[13rem]`} data-tone={step.tone}>{step.body}</div>
            <div className="flex flex-col gap-2"><p className="text-caption text-subtle">{step.n}</p><h3 className="heading-h5">{step.title}</h3><p className="max-w-[16rem] text-body text-muted">{step.text}</p></div>
          </div>
        ))}
      </div>
      <div className="grid gap-8 rounded-xl border border-border bg-white p-6 large:grid-cols-2 large:gap-20 large:p-10" fd-parent="">
        <div className="flex flex-col gap-3"><p className={s.label}>Getting started</p><h3 className="heading-h4">Start with the last pack you sent.</h3><p className="max-w-[28rem] text-body text-muted">Share your latest board pack and the calendar for the year ahead. Auvant rebuilds it on live data first, so you can compare the two side by side before the next meeting.</p></div>
        <div className="flex flex-col gap-3"><p className={s.label}>A note on commentary</p><p className="max-w-[30rem] text-body text-muted">Auvant drafts the commentary from the numbers and flags anything it cannot support with a source. Your team decides what the board hears and how it is worded. Nothing is sent to directors without a named approver.</p></div>
      </div>
    </Band>
  );
}
