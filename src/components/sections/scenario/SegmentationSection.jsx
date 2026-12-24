import Button from "@/components/ui/Button";
import { Band, Header } from "./bits";
import Globe from "./Globe";
import s from "./scenario.module.css";

const POINTS = [
  { title: "Find the entities at risk", text: "See which entities carry the most exposure and where headroom is thinnest.", d: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0" },
  { title: "Tailor the plan", text: "Adapt funding and timing to what each entity and currency needs.", d: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" },
  { title: "Measure headroom by entity", text: "Learn what each scenario does for every part of the group.", d: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
];

/** Dark band: a dotted field with two entity cards joined to it, and three points below. */
export default function SegmentationSection() {
  return (
    <Band tone="dark">
      <Header dark eyebrow="Entities and currencies" first="The consolidated number" second="hides the risk." text="Show every entity its own position. Auvant tests scenarios by entity, currency and facility, then shows which ones breach and where, so the group number never hides a problem.">
        <Button text="Learn more" link="/platform" variant="secondary" caret />
      </Header>

      <div className="relative min-h-[26rem] overflow-hidden" fd-parent="" fd-self="" role="img" aria-label="Two entities, Americas and APAC, with their covenant headroom">
        <Globe className="absolute inset-0" />
        <div className={`${s.card} ${s.float} absolute top-[14%] right-[8%] text-primary w-[46%] max-w-[13rem] p-3 small:right-[18%]`}>
          <p className={s.label}>Entity · Americas</p><p className="my-1 text-[1.75rem] leading-none font-medium tracking-[-0.02em]">1.60x</p><span className="rounded bg-[#ffd9b8] px-1.5 py-0.5 text-[0.5625rem] text-orange">Version B · Watch</span>
        </div>
        <div className={`${s.card} ${s.float} absolute bottom-[8%] left-[8%] text-primary w-[46%] max-w-[13rem] p-3 small:left-[34%]`} style={{ animationDelay: "-3s" }}>
          <p className={s.label}>Entity · APAC</p><p className="my-1 text-[1.75rem] leading-none font-medium tracking-[-0.02em] text-orange">1.30x</p><span className="rounded bg-[#d5e6f5] px-1.5 py-0.5 text-[0.5625rem] text-primary">Version A · Below floor</span>
        </div>
      </div>

      <ul className="grid gap-8 small:grid-cols-3" fd-parent="">
        {POINTS.map((point) => (
          <li key={point.title} className="flex flex-col gap-4">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white/70" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={point.d} /></svg>
            <h3 className="heading-h5 text-white">{point.title}</h3>
            <p className="max-w-[16rem] text-body text-white/60">{point.text}</p>
          </li>
        ))}
      </ul>
    </Band>
  );
}
