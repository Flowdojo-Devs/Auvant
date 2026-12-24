import Button from "@/components/ui/Button";
import { Band, Header } from "../scenario/bits";
import s from "../scenario/scenario.module.css";

const BEST = "M0 62C30 58 52 50 86 42S140 30 170 22S210 12 240 6";
const BASE = "M0 62C40 60 80 58 120 54S190 48 240 44";
const PAGES = ["Agenda", "Financial summary", "Capital and liquidity", "Covenants and risk", "Decisions requested"];

/** Impact: a large tinted panel holding one page of the pack, with its page list beside it. */
export default function ImpactSection() {
  return (
    <Band tone="grey">
      <Header eyebrow="Impact" first="Turn the quarter" second="into a decision." text="Give directors the answer first and the detail second. Each page leads with what changed, what it means and what you need them to approve.">
        <Button text="Book a Demo" link="/contact" />
      </Header>
      <div className={`${s.panel} items-start p-4 small:p-10`} data-tone="cool" fd-parent="" fd-self="">
        <div className="grid w-full gap-4 large:grid-cols-[minmax(0,0.3fr)_minmax(0,1fr)]">
          <div className={`${s.card} hidden flex-col gap-2 self-start p-4 large:flex`}>
            <p className={`${s.label} pb-1`}>Q3 board pack · 38 pages</p>
            {PAGES.map((name, i) => (
              <p key={name} className={`flex items-center gap-2 rounded-md border px-2 py-2 text-caption ${i === 3 ? "border-border bg-white font-medium shadow-sm" : "border-transparent text-muted"}`}><span className="text-[0.5625rem] text-subtle">{String(i + 1).padStart(2, "0")}</span>{name}</p>
            ))}
          </div>
          <div className={`${s.card} flex flex-col gap-5 p-4 small:p-8`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2"><p className="heading-h4">Covenants and risk</p><p className={s.label}>Page 4 · Net debt / EBITDA · Q3 FY27</p></div>
              <span className="rounded-full bg-success-bg px-2 py-1 text-[0.625rem] uppercase tracking-[0.06em] text-health-text">Approved</span>
            </div>
            <div className="grid grid-cols-2 gap-3 large:grid-cols-4">
              {[["Net debt / EBITDA", "2.0x", "-0.1"], ["Covenant floor", "1.5x", ""], ["Headroom", "2.05x", "+14%"], ["Liquidity", "$48M", "+3.2%"]].map(([label, value, delta]) => (
                <div key={label} className="flex min-h-24 flex-col justify-between rounded-xl border border-border bg-white/70 p-4">
                  <p className={s.label}>{label}</p>
                  <p className="flex items-center gap-2 text-[1.75rem] leading-none font-medium tracking-[-0.03em]">{value}{delta && <span className="rounded bg-success-bg px-1.5 py-0.5 text-caption font-medium text-health-text">{delta}</span>}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-3 large:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-white/70 p-5">
                <p className="flex flex-wrap justify-between gap-2"><span className={s.label}>Headroom, last 12 months</span><span className="flex gap-4 text-[0.625rem] uppercase tracking-[0.06em] text-subtle"><span>- - Floor</span><span className="text-green">— Actual</span></span></p>
                <svg viewBox="0 0 240 70" preserveAspectRatio="none" className="aspect-[240/70] w-full overflow-visible" fill="none" aria-hidden="true">
                  <path d={`${BEST}V70H0Z`} fill="#65a35826" className={s.area} />
                  <path d={BASE} pathLength="1" className={`${s.line} ${s.base}`} />
                  <path d={BEST} pathLength="1" className={`${s.line} ${s.best}`} />
                </svg>
                <p className={`${s.label} flex justify-between`}><span>Q4 FY26</span><span>Q1</span><span>Q2</span><span>Q3 FY27</span></p>
              </div>
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-white/70 p-5">
                <p className={s.label}>What the board is told</p>
                <p className="text-body">Headroom improved for the third quarter running. No covenant is within 0.5x of its floor.</p>
                <p className="mt-auto flex items-center gap-1.5 border-t border-border pt-3 text-[0.625rem] uppercase text-health-text"><i className="inline-block h-1.5 w-1.5 rounded-full bg-green" />3 sources checked today</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Band>
  );
}
