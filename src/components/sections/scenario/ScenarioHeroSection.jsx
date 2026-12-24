import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import LogoMarquee from "../shared/LogoMarquee";
import s from "./scenario.module.css";

const ROWS = [["Base case", "3.1%", null, "$4.20"], ["Rates +100 bps", "3.6%", "+16%", "$3.94"], ["Refinance 2027 notes", "3.4%", "+10%", "$5.12"]];

// Props mirror the future Sanity fields.
export default function ScenarioHeroSection({
  eyebrow = "Scenario planning",
  first = "Plan the scenarios.",
  second = "Not just the forecast.",
  text = "Test your capital against the outcome that matters most. Auvant's models and senior partners compare rates, funding and operating cases against your covenants, then back the strongest one.",
}) {
  return (
    <>
      <section className="pt-28 pb-10 md:pt-36">
        <Container className="grid items-center gap-12 large:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] large:gap-24">
          <div className="flex flex-col items-start gap-6" fd-parent="">
            <Eyebrow className={`${s.mono} text-muted`}>{eyebrow}</Eyebrow>
            <h1 fd-animate="heading-reveal" className="heading-h1">{first}<br /><span className={s.accent}>{second}</span></h1>
            <p className="max-w-[28rem] text-large text-muted">{text}</p>
            <form action="/contact" className="flex w-full max-w-[25rem] items-center gap-2 rounded-xl border border-border bg-white p-1.5">
              <input type="email" name="email" placeholder="What's your work email?" aria-label="Work email" className="min-w-0 flex-1 bg-transparent px-3 text-body outline-none placeholder:text-subtle" />
              <Button text="Book a Demo" type="submit" />
            </form>
          </div>

          <div className={`${s.panel} min-h-[26rem] large:min-h-[28rem]`} fd-parent="" fd-self="" role="img" aria-label="A scenario test comparing a base case, a rates stress and a refinancing">
            <div className={`${s.card} ${s.float} absolute top-[14%] left-[7%] hidden w-[52%] p-3 small:block`} aria-hidden="true">
              <div className="mb-3 flex gap-1">{[0, 1, 2].map((i) => <i key={i} className="inline-block h-1.5 w-1.5 rounded-full bg-neutral-40" />)}</div>
              <div className="flex gap-3">
                <span className="aspect-square w-2/5 rounded-md bg-background-secondary" />
                <div className="flex flex-1 flex-col gap-2"><span className="h-1.5 rounded bg-neutral-30" /><span className="h-1.5 w-3/4 rounded bg-neutral-30" /><p className="pt-2 text-body font-medium">$240M <span className="text-subtle line-through">$262M</span></p></div>
              </div>
            </div>
            <div className={`${s.card} relative w-full max-w-[24rem] small:absolute small:right-[6%] small:bottom-[12%] small:w-[62%] p-4`} aria-hidden="true">
              <p className="mb-3 flex items-center justify-between"><span className={s.label}>Capital plan test</span><span className="flex items-center gap-1 text-[0.625rem] uppercase text-health-text"><i className="inline-block h-1.5 w-1.5 rounded-full bg-green" />Live</span></p>
              <p className={`${s.label} grid grid-cols-[1.5fr_1fr_1fr] gap-2 pb-2`}><span>Scenario</span><span>Headroom</span><span>Cost</span></p>
              {ROWS.map(([name, rate, delta, cost], i) => (
                <p key={name} className={`grid grid-cols-[1.5fr_1fr_1fr] items-center gap-2 rounded-md px-1 py-2 text-caption ${i === 2 ? "border border-border bg-white shadow-sm" : ""}`}>
                  <span className="font-medium">{name}</span>
                  <span>{rate} {delta && <b className="rounded bg-success-bg px-1 text-[0.5625rem] font-medium text-health-text">{delta}</b>}</span>
                  <span>{cost}</span>
                </p>
              ))}
              <p className={`${s.label} mt-4 flex justify-between`}><span>Funding allocation</span><span className="text-health-text">Scaling: Refinance</span></p>
              <div className="mt-2 flex gap-1"><span className="h-1.5 flex-[17] rounded-full bg-neutral-40" /><span className="h-1.5 flex-[17] rounded-full bg-neutral-40" /><span className="h-1.5 flex-[66] rounded-full bg-green" /></div>
            </div>
          </div>
        </Container>
      </section>
      <LogoMarquee title="Supporting $24.8B of capital decisions for finance teams worldwide" />
    </>
  );
}
