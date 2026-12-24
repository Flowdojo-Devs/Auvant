import { Band } from "./bits";
import Eyebrow from "@/components/ui/Eyebrow";
import s from "./scenario.module.css";

const QUEUE = [["Refinance 2027 notes", "Running", 62, "bg-green", "text-health-text"], ["Rates +100 bps", "In review", 30, "bg-white/30", "text-white/60"], ["Equity raise", "Scaling", 88, "bg-green", "text-ready-bg"]];

/** Dark band: what your team sets (left card) and what Auvant moves forward (three cards joined by dashed lines). */
export default function HumanAiSection() {
  return (
    <Band tone="dark">
      <div className="grid items-center gap-12 large:grid-cols-2 large:gap-20" fd-parent="">
        <div className="flex flex-col items-start gap-6">
          <Eyebrow tone="light" className={`${s.mono} text-white/60`}>Modelling and judgement</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[30rem] text-white">Your capital goals.<br /><span className={s.accent}>More capacity to reach them.</span></h2>
          <p className="max-w-[26rem] text-large text-white/70">Keep the strategic decisions with your team. Let Auvant take on the work of building, testing and comparing the cases.</p>
          <ul className="flex flex-col gap-3 text-large text-white/70"><li className="flex gap-3"><span className="text-white/40">+</span>You set the direction.</li><li className="flex gap-3"><span className="text-white/40">+</span>Auvant moves it forward.</li></ul>
        </div>

        <div className={`${s.panel} p-5 small:p-6`} data-tone="dark" role="img" aria-label="A capital plan set by your team, and three scenarios Auvant is working through">
          <div className="grid w-full gap-4 small:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className={`${s.dark} flex flex-col gap-3 p-4`}>
              <p className="text-[0.5625rem] uppercase tracking-[0.06em] text-white/50">Capital plan</p>
              <p className="text-body font-medium">Set by your team</p>
              {[["Outcome", "Covenant headroom"], ["Guardrails", "Rating · Minimum cash"], ["Entities", "All six"], ["Approvals", "CFO · Treasurer · Board"]].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-0.5 border-t border-white/10 pt-2"><p className="text-[0.5rem] uppercase tracking-[0.06em] text-white/40">{k}</p><p className="text-caption">{v}</p></div>
              ))}
              <p className="mt-2 text-[0.5rem] uppercase tracking-[0.06em] text-white/40">Approves every change</p>
            </div>
            <div className="flex flex-col gap-3">
              {QUEUE.map(([name, status, w, bar, tone]) => (
                <div key={name} className={`${s.dark} flex flex-col gap-2 p-3`}>
                  <p className="flex items-center justify-between text-caption font-medium"><span>{name}</span><span className={`text-[0.5rem] uppercase ${tone}`}>{status}</span></p>
                  <p className="text-[0.5rem] uppercase tracking-[0.06em] text-white/40">Built and tested by Auvant</p>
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
