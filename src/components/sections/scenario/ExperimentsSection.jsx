import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import s from "./scenario.module.css";

const COLS = [
  { n: "01", name: "Funding", tag: "+ Extend maturity", body: <div className="flex gap-2"><div className="flex-1 rounded-md bg-background-secondary p-2 text-center"><p className="text-body font-medium">6.2%</p><p className="text-[0.5rem] text-subtle">5-YEAR</p></div><div className="flex-1 rounded-md border border-green bg-white p-2 text-center"><span className="rounded bg-green px-1 text-[0.5rem] text-white">BEST VALUE</span><p className="text-body font-medium">6.6%</p><p className="text-[0.5rem] text-subtle">7-YEAR</p></div></div> },
  { n: "02", name: "Operations", tag: "+ Cost programme", body: <div className="flex flex-col gap-2"><span className="h-8 rounded-md bg-background-secondary" /><p className="text-body font-medium">2.3x</p><span className="rounded border border-green px-2 py-1 text-[0.5625rem] text-health-text">Revenue -5% · Capex +10%</span></div> },
  { n: "03", name: "Covenants", tag: "+ Waiver request", body: <div className="flex flex-col gap-2"><p className="flex justify-between text-caption"><span className="text-muted">Headroom</span><b className="font-medium text-orange">1.45x</b></p><span className="relative flex rounded-full bg-background-secondary"><span className="block rounded-full bg-orange py-[0.1875rem]" style={{ width: "48%" }} /><i className="absolute inset-y-0 w-px bg-primary/40" style={{ left: "50%" }} /></span><p className="flex justify-between border-t border-border pt-2 text-caption"><span className="text-muted">Floor</span><b className="font-medium">1.5x</b></p></div> },
];

/** Test what drives value: text and bullets on the left, a tinted panel with three steps and a result on the right. */
export default function ExperimentsSection() {
  return (
    <section className="py-14 md:py-20 large:py-24">
      <Container className="grid items-center gap-10 large:grid-cols-2 large:gap-20">
        <div className="flex flex-col items-start gap-6" fd-parent="">
          <Eyebrow className={`${s.mono} text-muted`}>Scenario types</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[30rem]">Test what drives value.<br /><span className={s.accent}>From funding to covenants.</span></h2>
          <p className="max-w-[26rem] text-large text-muted">Focus on the moments that shape your capital. Auvant builds cases across funding, operations and covenants, so every scenario ties back to a business outcome.</p>
          <ul className="flex flex-col gap-3 text-large text-muted">
            {["Funding options, maturities and pricing", "Operating, FX and capex stress cases", "Covenant, liquidity and rating checks"].map((point) => <li key={point} className="flex gap-3"><span className="text-subtle">+</span>{point}</li>)}
          </ul>
        </div>

        <div className={`${s.panel} items-stretch`} data-tone="cool" fd-parent="" fd-self="">
          <div className="flex w-full flex-col gap-3">
            <div className="grid gap-2 small:grid-cols-3">
              {COLS.map((col) => (
                <div key={col.n} className="flex flex-col gap-2">
                  <div className={`${s.card} flex flex-1 flex-col gap-3 p-3`}><p className={s.label}><span className="mr-2 text-neutral-50">{col.n}</span>{col.name}</p>{col.body}</div>
                  <span className="rounded-md border border-green bg-white/60 px-2 py-2 text-[0.5625rem] uppercase tracking-[0.04em] text-health-text">{col.tag}</span>
                </div>
              ))}
            </div>
            <div className={`${s.card} flex items-center justify-between gap-4 p-4`}>
              <div className="flex flex-col gap-1"><p className={s.label}>Measured on</p><p className="heading-h5">Covenant headroom</p><p className="text-[0.5625rem] uppercase tracking-[0.04em] text-health-text">Guardrail: minimum cash</p></div>
              <svg viewBox="0 0 80 28" className="hidden w-1/4 small:block" fill="none" aria-hidden="true"><path d="M0 22C14 21 18 24 30 18S50 12 60 8 72 4 80 2V28H0Z" fill="#65a35826" /><path d="M0 22C14 21 18 24 30 18S50 12 60 8 72 4 80 2" pathLength="1" className={`${s.line} ${s.best}`} /></svg>
              <div className="flex flex-col items-end gap-1"><p className="text-[1.75rem] leading-none font-medium tracking-[-0.02em]">2.05x</p><span className="rounded bg-success-bg px-1.5 py-0.5 text-[0.5625rem] uppercase text-health-text">+14% vs base</span></div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
