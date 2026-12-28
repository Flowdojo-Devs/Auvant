"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import s from "./Spotlight.module.css";

const photo = (name) => `/images/industries/spot-${name}.webp`;

// Figma 131:33666 (copy and figures from 156:8511 to 156:8836). Technology and Automotive have no case study page yet.
const SECTORS = [
  {
    name: "Energy", image: "energy", position: "50% 15%",
    stat: ["-60 bps", "Margin cut at commissioning", "Halvorsen Energy, Oslo"],
    title: "Long builds. Volatile prices. Cash years away.",
    text: "Capital goes out years before revenue comes in, while prices and rates shift under the plan. Lenders want proof the cash will land on time.",
    help: ["Model every project from first spend to first revenue", "Tie each refinancing to commissioning milestones", "Stress-test cash flow against price and rate swings"],
    button: ["Read Case Study", "/case-studies/energy"],
  },
  {
    name: "Industrials", image: "industrials",
    stat: ["9%", "Capital gains added in 4 months", "Meridian Holdings, London"],
    title: "Fragmented entities. Hidden covenants. No group view.",
    text: "Dozens of entities, each with its own facilities and tests. By the time the group view is assembled, the quarter has already closed.",
    help: ["Put every facility and covenant in one live model", "Sequence carve-outs, refinancing and buybacks as one plan", "Flag covenant drift before the quarter closes"],
    button: ["Read Case Study", "/case-studies/meridian-holdings"],
  },
  {
    name: "Healthcare", image: "healthcare",
    stat: ["$220M", "R&D capital redeployed", "Kestrel Pharmaceuticals, Basel"],
    title: "Long pipelines. Binary outcomes. Patent cliffs.",
    text: "Most programmes take a decade and never reach market, while today’s revenue rests on patents that expire. Every R&D dollar has to earn its place.",
    help: ["Rank every programme by risk-adjusted return", "Fund the pipeline stage by stage, not by habit", "Plan licensing and disposals before the patent cliff"],
    button: ["Read Case Study", "/case-studies/healthcare"],
  },
  {
    name: "Technology", image: "technology",
    stat: ["-18%", "Cut from a target’s asking price", "Lolvana Technology, Singapore"],
    title: "Fast growth. Contested valuations. Idle cash.",
    text: "Growth outruns proof of value, so every deal gets priced on a story. Meanwhile, cash piles up on the balance sheet with no clear plan.",
    help: ["Value targets on unit economics, not headlines", "Weigh every acquisition against cash and dilution", "Set a clear policy for buybacks and growth capital"],
    button: ["Talk To A Partner", "/contact"],
  },
  {
    name: "Consumer", image: "consumer",
    stat: ["11 days", "Faster cash conversion cycle", "Northgate Retail, Manchester"],
    title: "Thin margins. Seasonal cash. Costly stores.",
    text: "A few peak weeks pay for the year, while stock, leases and supplier terms lock up cash in between. One wrong forecast can squeeze the group.",
    help: ["Forecast cash week by week through the peak", "Rebalance stock, supplier terms and payment days", "Rank every store by the cash it really earns"],
    button: ["Read Case Study", "/case-studies/consumer"],
  },
  {
    name: "Automotive", image: "automotive",
    stat: ["$600M", "EV capex re-phased, no new debt", "Vantor Automotive, Stuttgart"],
    title: "EV transition. Ageing plants. Supplier risk.",
    text: "Billions must go into EV platforms while combustion plants still earn the profit, and one weak supplier can stop a whole line.",
    help: ["Phase EV investment against combustion cash flow", "Right-size the plant footprint before it costs you", "Spot supplier distress before it stops a line"],
    button: ["Talk To A Partner", "/contact"],
  },
];

export default function SpotlightSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-tint p-2 md:p-3">
      <div className="relative overflow-hidden rounded-lg bg-green-dark px-3 py-14 md:px-8 md:py-20 large:px-[4.25rem]">
        <Image width={926} height={1087} src="/images/process/light.svg" alt="" className={s.light} />
        {["left-[96.8%] top-20", "left-[2.2%] bottom-24"].map((position, i) => (
          <span key={position} className={`${s.drop} ${position}`} style={{ animationDelay: `${i * -3}s` }} aria-hidden="true">
            <Image width={8} height={158} src="/images/hero/falling-line.svg" alt="" />
          </span>
        ))}
        <Container padded={false} className="relative flex flex-col gap-12 large:gap-16">
          <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
            <Eyebrow tone="light">Sector Spotlight</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2 text-gradient-light max-w-[36.25rem]">The challenge, and how we solve it.</h2>
          </div>

          <div className="flex min-w-0 flex-col items-center gap-8" fd-parent="">
            <div role="tablist" aria-label="Sectors" className={s.bar}>
              {SECTORS.map((sector, i) => (
                <button key={sector.name} type="button" role="tab" aria-selected={active === i} className={s.tab} onClick={() => setActive(i)}>
                  {sector.name}
                </button>
              ))}
            </div>

            {/* every sector sits in the same grid cell, so the section is as tall as the tallest and never shifts */}
            <div className="grid w-full">
              {SECTORS.map((item, n) => (
                <div
                  key={item.name}
                  className={`${s.panel} grid overflow-hidden rounded-lg border border-[#ededed33] medium:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}
                  data-active={active === n ? "" : undefined}
                  aria-hidden={active !== n}
                  inert={active !== n}
                >
                  <div className="relative isolate min-h-[22rem] overflow-hidden medium:min-h-[34rem]">
                    <Image src={photo(item.image)} alt="" fill sizes="(min-width: 62rem) 36rem, 100vw" className="object-cover" style={{ objectPosition: item.position }} />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#00000033]" />
                    <div className={`${s.copy} absolute inset-x-4 bottom-4 flex max-w-[23.6875rem] flex-col gap-4 rounded-md border border-[#ededed] bg-white p-6 md:inset-x-6 md:bottom-6`}>
                      <p className="text-[3rem] leading-[1.083] font-medium text-[#3eaf27] capitalize">{item.stat[0]}</p>
                      <div className="flex flex-col gap-1">
                        <p className="text-[1rem] leading-[1.25] font-medium text-[#101010] capitalize">{item.stat[1]}</p>
                        <p className="text-[0.875rem] leading-[1.286] text-[#606060]">{item.stat[2]}</p>
                      </div>
                    </div>
                  </div>

                  <div className={`${s.copy} flex flex-col items-start justify-between gap-10 p-6 md:p-10 medium:py-6`}>
                    <div className="flex flex-col gap-12 large:gap-20">
                      <div className="flex flex-col gap-3">
                        <p className="text-[0.875rem] leading-[1.143] font-medium text-yellow">The Challenge</p>
                        <h3 className="heading-h3 text-white capitalize">{item.title}</h3>
                        <p className="max-w-[32rem] text-[0.9375rem] leading-[1.333] text-neutral-40">{item.text}</p>
                      </div>
                      <div className="flex flex-col gap-4">
                        <p className="text-[0.875rem] leading-[1.143] font-medium text-yellow">How We Help:</p>
                        <ol className="flex flex-col gap-2">
                          {item.help.map((line, i) => (
                            <li key={line} className="flex gap-1.5 border-b border-[#ededed33] p-3 text-[1.125rem] leading-[1.111] capitalize">
                              <span className="font-heading w-[1.3125rem] flex-none text-yellow">{String(i + 1).padStart(2, "0")}</span>
                              <span className="font-medium text-white">{line}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                    <Button variant="secondary" caret text={item.button[0]} link={item.button[1]} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
