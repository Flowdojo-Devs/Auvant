"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Odometer from "@/components/ui/Odometer";
import s from "./Pricing.module.css";


// Props mirror the future Sanity fields. The monthly price is not in the design:
// it is worked back from "Save 20%" on the yearly one.
const PLANS = [
  {
    name: "Briefing",
    price: { yearly: "Free", monthly: "Free" },
    text: "A 45-minute session with a senior partner on one live decision.",
    points: ["Direct access to a senior partner", "A clear recommendation, not a report", "A one-page decision memo"],
    button: { text: "Book a Briefing", link: "#" },
  },
  {
    name: "Advisory Retainer",
    popular: true,
    price: { yearly: "$150", monthly: "$187.50" },
    period: "/Month",
    text: "Ongoing partner counsel with the full platform and AI analyst.",
    points: ["Dedicated partner and analyst team", "AI analysis reviewed by partners", "Live capital model and scenarios", "Board-ready packs every quarter"],
    button: { text: "Start a Retainer", link: "#" },
  },
  {
    name: "Enterprise Program",
    highlight: true,
    price: { yearly: "Custom", monthly: "Custom" },
    text: "Multi-entity programs for groups and listed companies.",
    points: ["Everything in Retainer", "Oversight across every entity", "Private cloud or on-prem deployment", "Integrated board portal", "Named partner team on call"],
    button: { text: "Talk to Sales", link: "#" },
  },
];

const BILLING = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

export default function PricingSection({
  eyebrow = "Pricing",
  heading = "Choose the support your decision needs.",
  saving = "Save 20%",
  popularLabel = "Most Popular",
  plans = PLANS,
}) {
  const [billing, setBilling] = useState("yearly");

  return (
    <section className="py-14 md:py-20">
      <Container className="flex flex-col items-center gap-10 large:gap-12">
      <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 fd-animate="heading-reveal" className={`heading-h2 max-w-[33rem] text-balance ${s.heading}`}>{heading}</h2>
      </div>

      <div className="flex w-full max-w-[80rem] flex-col items-center gap-8">
        <div className="flex flex-wrap items-center justify-center gap-3" fd-parent="" fd-self="">
          <div className={s.toggle} role="group" aria-label="Billing period">
            <span className={s.thumb} style={{ translate: billing === "yearly" ? "100%" : "0" }} aria-hidden="true" />
            {BILLING.map(({ id, label }) => (
              <button key={id} type="button" aria-pressed={billing === id} onClick={() => setBilling(id)}>
                {label}
              </button>
            ))}
          </div>
          <span className="rounded-full bg-green/10 px-3 py-2 text-[0.875rem] leading-[1.429] font-medium text-green">{saving}</span>
        </div>

        <ul className="grid w-full max-w-[28rem] items-end gap-4 large:max-w-none large:grid-cols-3 large:gap-5" fd-parent="">
          {plans.map((plan) => (
            <li key={plan.name} className={plan.popular ? s.popular : "flex"}>
              {plan.popular && <p className="px-4 text-[1.125rem] leading-[1.333] text-white">{popularLabel}</p>}
              <div className={`${s.card} ${plan.popular ? s.cardPopular : plan.highlight ? s.cardHighlight : s.cardPlain}`}>
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col items-start gap-3">
                    <p className="rounded-full border border-[#afafaf1f] bg-white px-3 py-1.5 text-[0.875rem] leading-[1.429] shadow-[0_0.25rem_0.5rem_#b6b6b614]">
                      <span className={plan.highlight ? s.badge : undefined}>{plan.name}</span>
                    </p>
                    <p className="font-heading text-[3rem] leading-[1]" aria-live="polite">
                      <Odometer key={plan.price[billing]} value={plan.price[billing]} />
                      {plan.period && <span className="font-body text-[1rem] text-muted">{plan.period}</span>}
                    </p>
                    <p className="max-w-[17rem] text-body text-muted">{plan.text}</p>
                  </div>
                  <div className="flex flex-col gap-4 border-t border-border pt-6">
                    <h3 className="font-body text-[1.125rem] leading-[1.333] font-medium">What’s Included:</h3>
                    <ul className="flex flex-col gap-2">
                      {plan.points.map((point) => (
                        <li key={point} className="flex items-center gap-1.5 text-body text-muted">
                          <Image width={20} height={20} src="/images/pricing/check.svg" alt="" className="w-5 flex-none" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <Button {...plan.button} variant={plan.popular ? "primary" : "secondary"} className="w-full" />
              </div>
            </li>
          ))}
        </ul>
      </div>
      </Container>
    </section>
  );
}
