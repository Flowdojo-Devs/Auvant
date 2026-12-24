"use client";

import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { useState } from "react";

const BASE = 1.8;
const FLOOR = 1.5;
// each filter nudges covenant headroom (illustrative figures)
const FILTERS = [
  { id: "rates", label: "Rates +100 bps", effect: -0.35 },
  { id: "refi", label: "Refinance 2027 notes", effect: 0.2 },
  { id: "capex", label: "Capex +10%", effect: -0.15 },
  { id: "fx", label: "FX shock −5%", effect: -0.1 },
  { id: "equity", label: "Equity raise $20M", effect: 0.3 },
  { id: "timing", label: "Delay disposal 6 months", effect: -0.2 },
];

const STEPS = [
  { title: "Build your scenario", text: "Start from today's live position, with every entity and facility already in the model." },
  { title: "Apply filters", text: "Layer on rates, funding, operating and timing changes, and see headroom move straight away." },
  { title: "Export and present", text: "Take the result to your board as a partner-reviewed paper, with every assumption sourced." },
];

/** Interactive "build a precise scenario" section: toggling filters changes covenant headroom. */
export default function ScenarioBuilderSection() {
  const [active, setActive] = useState(["rates"]);
  const headroom = Math.max(0.2, BASE + FILTERS.filter((f) => active.includes(f.id)).reduce((sum, f) => sum + f.effect, 0));
  const below = headroom < FLOOR;
  const toggle = (id) => setActive((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]));

  return (
    <section className="py-14 md:py-20">
      <Container className="grid gap-10 large:grid-cols-2 large:items-center large:gap-20">
        <div className="flex flex-col gap-8" fd-parent="">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>Scenario modelling</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[34rem]">Build precise scenarios in a few clicks.</h2>
          </div>
          <ol className="flex flex-col gap-6">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-green text-caption text-white">{i + 1}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="heading-h6">{step.title}</h3>
                  <p className="text-large text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex w-full flex-col gap-4 rounded-xl border border-border bg-white p-4 small:p-6" fd-parent="" fd-self="">
          <p className="text-caption text-subtle">Filters</p>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const on = active.includes(filter.id);
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(filter.id)}
                  className={`rounded-full border px-3 py-1.5 text-body transition-colors ${on ? "border-green-dark bg-green-dark text-white" : "border-border bg-white text-muted hover:border-green"}`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 rounded-lg bg-background-secondary p-4">
            <p className="flex items-end justify-between gap-3">
              <span className="text-body text-muted">Covenant headroom</span>
              <span className={`text-[2rem] leading-none font-medium tracking-[-0.02em] ${below ? "text-orange" : "text-primary"}`}>{headroom.toFixed(2)}x</span>
            </p>
            <div className="relative flex rounded-xl bg-white">
              <span className="block rounded-xl py-1 transition-all duration-500" style={{ width: `${Math.min(100, (headroom / 3) * 100)}%`, background: below ? "var(--color-orange)" : "var(--color-green)" }} />
              <span className="absolute inset-y-0 w-px bg-primary/40" style={{ left: `${(FLOOR / 3) * 100}%` }} />
            </div>
            <p className="flex justify-between text-caption text-subtle"><span>0x</span><span>{FLOOR}x floor</span><span>3.0x</span></p>
            <p className="text-body text-muted" aria-live="polite">
              {below ? "Below the floor. This case needs a funding action before it goes to the board." : "Above the floor. This case holds up with room to spare."}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
