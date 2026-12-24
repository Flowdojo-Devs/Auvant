import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import StackCards from "@/components/ui/StackCards";
import Link from "next/link";
import ScenarioBuilderSection from "./ScenarioBuilderSection";
import { Bar, Check, Pill, SOURCES, USE_CASES } from "./storyBits";
import s from "./PlatformStory.module.css";

const STEPS = [
  {
    title: "Connect the numbers",
    text: "Bring your ERP, treasury, banks and existing models into one consistent view. No rebuild on your side.",
    visual: <div className="flex flex-wrap gap-2">{SOURCES.map((source) => <Pill key={source}>{source}</Pill>)}</div>,
  },
  {
    title: "Understand the structure",
    text: "Debt, equity, facilities and covenants across every entity, mapped into one live model.",
    visual: (
      <div className="flex flex-col gap-4">
        <Bar label="Debt" value="$115M" share={62} color="var(--color-green-dark)" />
        <Bar label="Equity" value="$77M" share={42} color="var(--color-green)" />
        <Bar label="Cash flow" value="+$12M" share={24} color="var(--color-ready-bg)" />
      </div>
    ),
  },
  {
    title: "Challenge the assumptions",
    text: "Test rates, funding and operating changes before you commit, and watch headroom move.",
    visual: (
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap gap-2"><Pill on>Rates +100 bps</Pill><Pill>Refinance</Pill></div>
        <p className="text-[2.5rem] leading-none font-medium tracking-[-0.03em] text-orange">1.45x</p>
        <p className="text-body text-muted">Below the 1.5x floor</p>
      </div>
    ),
  },
  {
    title: "Make the case",
    text: "A partner-reviewed, board-ready recommendation with every assumption and source accounted for.",
    visual: <ul className="flex flex-col gap-3">{["Assumptions documented", "Scenarios tested", "Sources linked", "Ready for board review"].map((item) => <Check key={item}>{item}</Check>)}</ul>,
  },
];

/** a pinned heading with big step cards scrolling past, a dark scenario panel and an editorial use-case list. */
export default function PlatformStory() {
  return (
    <>
      <section className="py-14 md:py-20">
        <Container className="grid gap-10 large:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] large:gap-20">
          <div className="flex h-fit flex-col items-start gap-6 large:sticky large:top-28" fd-parent="">
            <Eyebrow>How it works</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2">From scattered numbers to a board decision.</h2>
            <p className="text-large text-muted">Four steps to understand your capital position, challenge assumptions and set a clear direction.</p>
            <Button text="Book a Demo" link="/contact" />
          </div>

          <StackCards>
            {STEPS.map((step, i) => (
              <article key={step.title} className="grid min-h-[22rem] gap-6 rounded-xl border border-border bg-white p-4 small:grid-cols-2 small:p-6">
                <div className="flex flex-col justify-between gap-8 p-2">
                  <p className="font-heading text-[3.5rem] leading-none text-green">0{i + 1}</p>
                  <div className="flex flex-col gap-3">
                    <h3 className="heading-h4">{step.title}</h3>
                    <p className="text-large text-muted">{step.text}</p>
                  </div>
                </div>
                <div className="flex flex-col justify-center rounded-lg bg-background-secondary p-6">{step.visual}</div>
              </article>
            ))}
          </StackCards>
        </Container>
      </section>

      <div className="rounded-xl bg-green-deep text-white [&_ol_.text-muted]:text-white/70 [&_h2]:text-white [&_ol_h3]:text-white">
        <ScenarioBuilderSection />
      </div>

      <section className="py-14 md:py-20">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col items-start gap-6" fd-parent="">
            <Eyebrow>Use cases</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[34rem]">Built for the decisions you actually face.</h2>
          </div>
          <ul className="flex flex-col border-t border-border" fd-parent="">
            {USE_CASES.map((item, i) => (
              <li key={item.title} className="border-b border-border">
                <Link href="/industries" className={`${s.row} flex items-center gap-4 py-5 small:gap-8`}>
                  <span className="w-8 flex-none text-caption text-subtle">0{i + 1}</span>
                  <span className={`${s.rowTitle} heading-h5 flex-1`}>{item.title}</span>
                  <span className="hidden max-w-[22rem] flex-1 text-body text-muted medium:block">{item.text}</span>
                  <span className={`${s.arrow} text-large`}>→</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
