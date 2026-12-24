import { Band, Header, PanelItem } from "../scenario/bits";
import s from "../scenario/scenario.module.css";

const OUTLINE = [["Agenda and minutes", true], ["Financial summary", true], ["Capital and liquidity", true], ["Covenants and risk", true], ["Decisions requested", false]];
const FIGURES = [["Revenue", "$412M", "ERP"], ["EBITDA", "$96M", "ERP"], ["Cash", "$48M", "Treasury"], ["Undrawn RCF", "$120M", "Bank"]];

/** What are board materials: three tinted panels, each with one small card. */
export default function OverviewSection() {
  return (
    <Band>
      <Header eyebrow="What are board materials?" first="The pack behind" second="every board decision." text="Board materials turn the quarter's numbers into a clear story: where the business stands, what changed, and what the directors are asked to decide. Auvant builds them from the same live model your team already trusts." />
      <div className="grid gap-x-3 gap-y-10 large:grid-cols-3" fd-parent="">
        <PanelItem tone="plain" title="Built to the board's agenda." text="Start from the pages your directors expect, in the order they expect them.">
          <div className={`${s.card} w-full max-w-[15rem] p-4`}>
            <p className={`${s.label} mb-3`}>Q3 board pack</p>
            {OUTLINE.map(([name, done]) => (
              <p key={name} className="flex items-center gap-2 border-b border-border py-1.5 text-caption last:border-0"><i className={`inline-flex h-3.5 w-3.5 flex-none items-center justify-center rounded-full text-[0.5rem] ${done ? "bg-green text-white" : "border border-neutral-40"}`}>{done ? "✓" : ""}</i>{name}</p>
            ))}
          </div>
        </PanelItem>
        <PanelItem tone="cool" title="Every figure has a source." text="See where each number came from, and when it was last refreshed.">
          <div className={`${s.card} w-full max-w-[15rem] p-4`}>
            <p className={`${s.label} mb-3`}>Figures · Q3 FY27</p>
            {FIGURES.map(([name, value, src]) => (
              <p key={name} className="flex items-center justify-between gap-2 border-b border-border py-1.5 text-caption last:border-0"><span className="text-muted">{name}</span><span className="flex items-center gap-2"><b className="font-medium">{value}</b><span className="rounded bg-success-bg px-1 text-[0.5rem] uppercase text-health-text">{src}</span></span></p>
            ))}
          </div>
        </PanelItem>
        <PanelItem tone="warm" title="Reviewed before it is sent." text="Your CFO and a senior partner sign off each version.">
          <div className="flex w-full max-w-[15rem] flex-col gap-2">
            <div className={`${s.card} flex flex-col gap-1.5 p-3`}><p className={s.label}>Comment · Treasurer</p><p className="text-caption">Add the 2027 maturity wall to page 3.</p><p className="text-[0.5rem] uppercase text-health-text">Resolved in draft 4</p></div>
            <div className={`${s.card} ${s.float} flex items-center gap-2 p-3`}><i className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-green text-[0.5rem] text-white">✓</i><p className="text-caption font-medium">Approved by CFO</p></div>
          </div>
        </PanelItem>
      </div>
    </Band>
  );
}
