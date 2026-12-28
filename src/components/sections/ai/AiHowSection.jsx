import { Band, Header } from "../scenario/bits";
import s from "../scenario/scenario.module.css";

const Row = ({ a, b, ok }) => <p className="flex items-center justify-between gap-3 border-b border-border py-1.5 text-caption last:border-0"><span className="text-[0.5625rem] uppercase tracking-[0.04em] text-subtle">{a}</span><span className={ok ? "font-medium text-health-text" : "font-medium"}>{b}</span></p>;
const Check = ({ children, ok = true }) => <p className="flex items-center gap-2 rounded-md border border-border bg-white px-2 py-1.5 text-caption"><i className={`inline-flex h-3.5 w-3.5 flex-none items-center justify-center rounded-full text-[0.5rem] ${ok ? "bg-green text-white" : "border border-neutral-40"}`}>{ok ? "✓" : ""}</i>{children}</p>;

const STEPS = [
  { tone: "plain", n: "01", title: "Ask", text: "Type a question the way you would ask a colleague, in your own words.", body: <div className={`${s.card} flex w-full max-w-[14rem] flex-col gap-2 p-3`}><p className={s.label}>Ask Auvant</p><p className="self-end rounded-xl rounded-br-sm bg-primary px-2.5 py-1.5 text-caption text-white">Which entity is closest to a covenant?</p><p className="rounded-full border border-border px-3 py-1.5 text-caption text-subtle">Ask a follow-up…</p></div> },
  { tone: "cool", n: "02", title: "Check the sources", text: "See each figure's source system, refresh time and how it was calculated.", body: <div className={`${s.card} flex w-full max-w-[14rem] flex-col gap-1.5 p-3`}><p className={s.label}>Sources</p><Check>ERP · trial balance</Check><Check>Treasury · cash</Check><Check>Banks · facilities</Check><Check ok={false}>Forecast · refreshing</Check></div> },
  { tone: "warm", n: "03", title: "Partner review", text: "A senior partner reads the answer and challenges it before it reaches the board.", body: <div className="flex w-full max-w-[14rem] flex-col gap-2"><div className={`${s.card} flex flex-col gap-1.5 p-3`}><p className={s.label}>Partner note</p><p className="text-caption">APAC is 0.2x below its floor. Worth a waiver conversation.</p></div><Check>Reviewed by partner</Check></div> },
  { tone: "cool", n: "04", title: "Act", text: "Take the answer into a scenario, a board pack or a lender conversation.", body: <div className={`${s.card} w-full max-w-[14rem] p-3`}><p className={`${s.label} mb-2`}>Next step</p><Row a="Scenario" b="Refinance 2027" /><Row a="Board pack" b="Page 4 drafted" ok /><p className="mt-2 flex justify-between text-[0.5rem] uppercase text-health-text"><span className="rounded bg-success-bg px-1">Ready</span><span>Approver: CFO</span></p></div> },
];

/** How it works: four panels with numbered steps. */
export default function AiHowSection() {
  return (
    <Band tone="grey">
      <Header eyebrow="How it works" first="From a question" second="to a decision." text="Auvant AI does the digging and the arithmetic. Your team and a senior partner keep the judgement." />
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
