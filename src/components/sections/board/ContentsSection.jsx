import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import s from "../scenario/scenario.module.css";

const CARDS = [
  ["01", "Performance", "+ Plan vs actual", <div key="a" className="flex flex-col gap-2"><p className="text-body font-medium">$412M</p><span className="flex h-8 items-end gap-1">{[40, 60, 48, 72, 66, 90].map((h, i) => <i key={i} className="flex-1 rounded-sm bg-neutral-40" style={{ height: `${h}%` }} />)}</span><span className="text-[0.5625rem] text-health-text">+6.8% vs plan</span></div>],
  ["02", "Capital", "+ Funding outlook", <div key="b" className="flex flex-col gap-2"><p className="flex justify-between text-caption"><span className="text-muted">Liquidity</span><b className="font-medium">$48M</b></p><span className="flex rounded-full bg-background-secondary"><span className="block rounded-full bg-green py-[0.1875rem]" style={{ width: "72%" }} /></span><p className="flex justify-between border-t border-border pt-2 text-caption"><span className="text-muted">Undrawn</span><b className="font-medium">$120M</b></p></div>],
  ["03", "Risk", "+ Covenant watch", <div key="c" className="flex flex-col gap-2"><p className="flex justify-between text-caption"><span className="text-muted">Headroom</span><b className="font-medium text-health-text">2.05x</b></p><span className="rounded border border-green px-2 py-1 text-[0.5625rem] text-health-text">Floor 1.5x · held</span><p className="text-[0.5625rem] text-muted">3 items to note</p></div>],
];

/** What goes in a pack: text and bullets on the left, a tinted panel of three page cards and a decision on the right. */
export default function ContentsSection() {
  return (
    <section className="py-14 md:py-20 large:py-24">
      <Container className="grid items-center gap-10 large:grid-cols-2 large:gap-20">
        <div className="flex flex-col items-start gap-6" fd-parent="">
          <Eyebrow className={`${s.mono} text-muted`}>What goes in the pack</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[30rem]">Everything the board needs.<br /><span className={s.accent}>Nothing it doesn&apos;t.</span></h2>
          <p className="max-w-[26rem] text-large text-muted">Auvant keeps each pack to what directors need to decide. Detail sits in the appendix, one click behind the page that refers to it.</p>
          <ul className="flex flex-col gap-3 text-large text-muted">
            {["Performance against plan and last year", "Capital structure, liquidity and funding outlook", "Covenants, risks and decisions requested"].map((point) => <li key={point} className="flex gap-3"><span className="text-subtle">+</span>{point}</li>)}
          </ul>
        </div>
        <div className={`${s.panel} items-stretch`} data-tone="warm" fd-parent="" fd-self="">
          <div className="flex w-full flex-col gap-3">
            <div className="grid gap-2 small:grid-cols-3">
              {CARDS.map(([n, name, tag, body]) => (
                <div key={n} className="flex flex-col gap-2">
                  <div className={`${s.card} flex flex-1 flex-col gap-3 p-3`}><p className={s.label}><span className="mr-2 text-neutral-50">{n}</span>{name}</p>{body}</div>
                  <p className="rounded-md border border-green px-2 py-1.5 text-[0.5625rem] uppercase tracking-[0.04em] text-health-text">{tag}</p>
                </div>
              ))}
            </div>
            <div className={`${s.card} flex items-center justify-between gap-4 p-4`}>
              <div className="flex flex-col gap-1"><p className={s.label}>Decision requested</p><p className="text-body font-medium">Approve the 2027 notes refinancing</p></div>
              <span className="rounded-full bg-success-bg px-2 py-1 text-[0.5625rem] uppercase text-health-text">Page 5</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
