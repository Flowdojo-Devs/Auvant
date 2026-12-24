import Button from "@/components/ui/Button";
import { Band, Header } from "../scenario/bits";
import s from "../scenario/scenario.module.css";

const SOURCES = [["ERP", "Trial balance", "Today 06:00"], ["Treasury", "Cash positions", "Today 06:10"], ["Banks", "Facility balances", "Today 06:15"]];

/** Dark band: figures traced from three systems, through the model, to a page of the pack. */
export default function SourcesSection() {
  return (
    <Band tone="dark">
      <Header dark eyebrow="Source of truth" first="Every figure traces" second="back to its source." text="Click any number in the pack to see the system it came from, when it was refreshed and who last changed it. Directors ask better questions when the arithmetic is settled.">
        <Button text="Learn more" link="/platform" variant="secondary" />
      </Header>
      <div className={`${s.panel} p-5 small:p-10`} data-tone="dark" fd-parent="" fd-self="" role="img" aria-label="Figures flowing from the ERP, treasury and banks, through the Auvant model, into a board pack page">
        <div className="grid w-full items-center gap-6 large:grid-cols-[minmax(0,1fr)_auto_minmax(0,0.8fr)_auto_minmax(0,1fr)]">
          <div className="flex flex-col gap-3">
            {SOURCES.map(([name, what, when]) => (
              <div key={name} className={`${s.dark} flex items-center justify-between gap-3 p-3`}><div className="flex flex-col gap-0.5"><p className="text-caption font-medium">{name}</p><p className="text-[0.5rem] uppercase tracking-[0.06em] text-white/40">{what}</p></div><p className="text-[0.5rem] uppercase text-white/50">{when}</p></div>
            ))}
          </div>
          <svg viewBox="0 0 60 20" className="hidden h-5 w-14 large:block" fill="none" aria-hidden="true"><path d="M0 10H58" stroke="#65a358" strokeWidth="1.5" className={s.dash} /><path d="M54 6l5 4-5 4" stroke="#65a358" strokeWidth="1.5" /></svg>
          <div className={`${s.dark} flex flex-col items-center gap-2 p-5 text-center`}><p className="text-[0.5625rem] uppercase tracking-[0.06em] text-white/50">Auvant model</p><p className="font-heading text-[2rem] leading-none"><span data-count>214</span></p><p className="text-caption text-white/60">figures checked</p><p className="rounded-full bg-green/20 px-2 py-0.5 text-[0.5rem] uppercase text-ready-bg">0 mismatches</p></div>
          <svg viewBox="0 0 60 20" className="hidden h-5 w-14 large:block" fill="none" aria-hidden="true"><path d="M0 10H58" stroke="#65a358" strokeWidth="1.5" className={s.dash} /><path d="M54 6l5 4-5 4" stroke="#65a358" strokeWidth="1.5" /></svg>
          <div className={`${s.card} flex flex-col gap-2 p-4`}>
            <p className={s.label}>Page 3 · Capital and liquidity</p>
            <p className="text-[1.75rem] leading-none font-medium tracking-[-0.02em]">$48M</p>
            <p className="text-caption text-muted">Cash above the $30M floor</p>
            <p className="flex items-center gap-1.5 border-t border-border pt-2 text-[0.5rem] uppercase text-health-text"><i className="inline-block h-1.5 w-1.5 rounded-full bg-green" />Treasury · refreshed 06:10</p>
          </div>
        </div>
      </div>
      <ul className="grid gap-8 large:grid-cols-3" fd-parent="">
        {[["Spot the change", "See what moved since the last pack and why, in one view."], ["Tie out in seconds", "Totals reconcile to the ledger, so nobody rechecks the sums."], ["Keep a clear record", "Each version, edit and approval is logged for the audit committee."]].map(([title, text]) => (
          <li key={title} className="flex flex-col gap-2"><h3 className="heading-h5 text-white">{title}</h3><p className="max-w-[20rem] text-body text-white/60">{text}</p></li>
        ))}
      </ul>
    </Band>
  );
}
