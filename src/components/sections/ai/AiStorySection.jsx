"use client";

import { useRef } from "react";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import FeatureCard from "@/components/ui/FeatureCard";
import PhoneCanvas from "./PhoneCanvas";

const ICONS = ["sparkle", "database", "check-square", "chart", "gear", "lock"];
const FEATURES = [
  ["Plain-English answers", "Ask a capital question the way you would ask a colleague."],
  ["Every figure sourced", "See which system a number came from and when it refreshed."],
  ["Partner-reviewed", "A senior partner checks what reaches your board."],
  ["Live on your data", "Connected to your ERP, treasury and banks, read-only."],
  ["Scenario-aware", "Compare rates, funding and covenant cases in one answer."],
  ["Private by design", "Your data never trains shared models."],
];

const POINTERS = [
  ["Ask anything", "Covenants, funding, rates or a deal, in your own words."],
  ["See the sources", "Every figure shows its system and refresh time."],
  ["Compare scenarios", "Base, stress and refinance cases side by side."],
  ["Take it to the board", "Turn an answer into a page of the pack in one click."],
];

const WRAP = "mx-auto w-full max-w-[90rem] px-4 md:px-6 large:px-20";
/** Where the 3D phone lands in a scene: an empty box with the phone's proportions (the canvas measures it). */
const Slot = ({ big }) => <div data-slot="" className={`mx-auto aspect-[1/2] w-full max-w-[9.5rem] small:max-w-[12rem] ${big ? "large:max-w-[19rem]" : "large:max-w-[16rem]"}`} />;

/**
 * The Auvant AI story: four ordinary sections (no fixed or viewport heights). One 3D phone, drawn on a fixed canvas by
 * `PhoneCanvas`, travels between the `Slot`s as you scroll: hero (right) -> ask (left) -> features (centre, flipped) -> it melts into the dashboard.
 */
export default function AiStorySection() {
  const root = useRef(null);

  return (
    <div ref={root}>
      <PhoneCanvas rootRef={root} />

      {/* 1 hero */}
      <section aria-label="Auvant AI" className="overflow-hidden bg-[linear-gradient(#213534_0%,#25463a_30%,#3f7a47_62%,#8bbd7c_100%)] py-12 large:py-20">
        <div className={`${WRAP} grid items-center gap-10 large:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]`}>
          <div className="flex max-w-[36rem] flex-col items-start gap-5 text-white" fd-parent="">
            <p className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[0.875rem] backdrop-blur">Auvant AI</p>
            <h1 fd-animate="heading-reveal" className="heading-h1 text-[#f6f2e7]">Ask your capital a question. Get an answer you can sign.</h1>
            <p className="max-w-[28rem] text-large text-white/75">Auvant AI answers in plain English from your live capital model, shows where every figure came from, and has a senior partner review what reaches the board.</p>
            <div className="flex flex-wrap items-center gap-3"><Button text="Book a Demo" link="/contact" variant="secondary" caret className="!bg-ready-bg" /><Button text="Explore the platform" link="/platform" variant="secondary" caret className="!border-transparent !bg-transparent !text-white" /></div>
          </div>
          <Slot />
        </div>
      </section>

      {/* 2 ask: phone on the left */}
      <section className="overflow-hidden py-12 large:py-20">
        <div className={`${WRAP} grid items-center gap-10 large:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]`}>
          <div className="large:order-2 large:justify-self-end">
            <div className="flex max-w-[44rem] flex-col items-start gap-6" fd-parent="">
              <Eyebrow className="text-muted">Ask</Eyebrow>
              <h2 fd-animate="heading-reveal" className="heading-h2">Ask in plain English.<br /><span className="text-green">Get the answer first.</span></h2>
              <p className="text-large text-muted">No query language and no waiting on a report. Ask what happens if rates rise, which entity is closest to a covenant, or whether you can afford the deal, and get a clear answer with the numbers behind it.</p>
              <ol className="grid w-full gap-x-8 gap-y-6 small:grid-cols-2">
                {POINTERS.map(([title, text], i) => (
                  <li key={title} className="flex gap-3">
                    <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-green-dark text-[0.75rem] text-white">{i + 1}</span>
                    <span className="flex flex-col gap-1"><b className="heading-h6 font-medium">{title}</b><span className="text-body text-muted">{text}</span></span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="large:order-1"><Slot /></div>
        </div>
      </section>

      {/* 3 features: phone flips to its back in the middle */}
      <section className="overflow-hidden py-12 large:py-20">
        <div className={`${WRAP} flex flex-col items-center gap-10`}>
          <div className="flex max-w-[36rem] flex-col items-center gap-3 text-center" fd-parent="">
            <Eyebrow className="text-muted">Why Auvant AI</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2">Built for answers<br /><span className="text-green">a board will accept.</span></h2>
          </div>
          <div className="grid w-full items-center gap-x-[4.5rem] gap-y-8 large:grid-cols-[minmax(0,1fr)_minmax(0,19rem)_minmax(0,1fr)]">
            <div className="order-2 grid grid-cols-1 gap-3 small:grid-cols-2 large:order-1 large:flex large:flex-col large:justify-center large:gap-3" fd-parent="">{FEATURES.slice(0, 3).map((f, i) => <Feature key={f[0]} item={f} icon={ICONS[i]} side="left" />)}</div>
            <div className="order-1 large:order-2"><Slot big /></div>
            <div className="order-3 grid grid-cols-1 gap-3 small:grid-cols-2 large:flex large:flex-col large:justify-center large:gap-3" fd-parent="">{FEATURES.slice(3).map((f, i) => <Feature key={f[0]} item={f} icon={ICONS[i + 3]} side="right" />)}</div>
          </div>
        </div>
      </section>

      {/* 4 the phone melts into the dashboard */}
      <section className="overflow-hidden py-12 large:py-20">
        <div className={`${WRAP} flex flex-col items-center gap-10`}>
          <div className="flex max-w-[40rem] flex-col items-center gap-3 text-center" fd-parent="">
            <h2 fd-animate="heading-reveal" className="heading-h2">From one question<br /><span className="text-green">to a live dashboard.</span></h2>
            <p className="max-w-[30rem] text-body text-muted">The same model sits behind every answer, so the dashboard and the AI never disagree.</p>
          </div>
          <div data-slot="" data-landscape="" className="mx-auto aspect-[2/1] w-full max-w-[58rem]" />
        </div>
      </section>
    </div>
  );
}

/** The site's FeatureCard, with a thin line to the phone on wide screens. */
function Feature({ item, icon, side }) {
  const left = side === "left";
  return (
    <div className="relative" data-hover-group="">
      <FeatureCard icon={`/images/about/${icon}.svg`} title={item[0]} text={item[1]} />
      <span aria-hidden="true" className={`pointer-events-none absolute top-1/2 hidden h-px w-[4.5rem] bg-green/60 large:block ${left ? "left-full" : "right-full"}`}>
        <i className={`absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-green ${left ? "right-0" : "left-0"}`} />
      </span>
    </div>
  );
}
