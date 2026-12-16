"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import s from "./Integrations.module.css";


// Radii of the four arcs on the 1280 x 640 drawing, inner first.
const ARCS = [219, 403.5, 537, 639.5];

/*
  Each item sits on an arc (0 = inner) at an angle in degrees. `small` is the angle
  on phones, where the arcs are tall ellipses and items need more room.
  Items with a label are categories; the rest are product logos.
  `at` is the exact centre on the design drawing, used from tablets up.
*/
const ITEMS = [
  { icon: "banking", label: "Banking", arc: 3, at: [720, 282.5], small: 90, large: true },
  { icon: "notion", name: "Notion", arc: 3, at: [394.5, 375.5], small: 125 },
  { icon: "stripe", name: "Stripe", arc: 2, at: [890.5, 416.5], small: 100 },
  { icon: "dashboards", label: "BI dashboards", arc: 2, at: [295.5, 611], small: 122 },
  { icon: "warehouse", label: "Data warehouse", arc: 2, at: [1129.5, 611], small: 45 },
  { icon: "spreadsheets", label: "Spreadsheets", arc: 0, at: [720, 708], small: 90 },
  { icon: "gmail", name: "Gmail", arc: 1, at: [373.5, 714.5], small: 153 },
  { icon: "treasury", label: "Treasury", arc: 1, at: [1051.5, 747], small: 50 },
  { icon: "slack", name: "Slack", arc: 3, at: [1314.5, 696.5], small: 58 },
  { icon: "claude", name: "Claude", arc: 3, at: [95.5, 824.5], small: 152 },
];

// position on the arc as percentages of the drawing
const point = (arc, angle) => {
  const radians = (angle * Math.PI) / 180;
  return [50 + (ARCS[arc] / 1280) * 100 * Math.cos(radians), 100 - (ARCS[arc] / 640) * 100 * Math.sin(radians)].map(
    (value) => `${value.toFixed(2)}%`,
  );
};

export default function IntegrationsSection({
  eyebrow = "Integrations",
  heading = "Plugs into the finance stack you already run.",
  text = "Connect your ERP, treasury, banks and warehouse once. Auvant keeps the model current from then on.",
  button = { text: "See All Integrations", link: "#" },
}) {
  const stage = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="overflow-hidden py-14 md:py-20">
      <Container className="flex flex-col gap-12 large:gap-16">
      <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[43rem]">{heading}</h2>
      </div>

      <div ref={stage} className={`relative mx-auto w-full max-w-[80rem] ${seen ? "" : s.waiting}`}>
        <div className={s.stage}>
          <svg className={s.arcs} viewBox="0 0 1280 640" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="arc-gradient" x1="0" x2="1280" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0" style={{ stopColor: "var(--color-teal)" }} />
                <stop offset="0.1636" style={{ stopColor: "var(--color-yellow)" }} />
                <stop offset="0.5023" style={{ stopColor: "var(--color-teal)" }} />
                <stop offset="0.8385" style={{ stopColor: "var(--color-yellow)" }} />
                <stop offset="1" style={{ stopColor: "var(--color-teal)" }} />
              </linearGradient>
            </defs>
            {ARCS.map((r, i) => (
              <path key={r} className={s.arc} style={{ "--i": i }} d={`M${640 - r} 640A${r} ${r} 0 0 1 ${640 + r} 640`} />
            ))}
          </svg>
          <div className={s.fade} aria-hidden="true" />

          <ul aria-label="Integrations">
            {ITEMS.map((item, i) => {
              // the drawing is 1280 x 640 and starts at 80, 288 in the design
              const x = `${(((item.at[0] - 80) / 1280) * 100).toFixed(2)}%`;
              const y = `${(((item.at[1] - 288) / 640) * 100).toFixed(2)}%`;
              const [mx, my] = point(item.arc, item.small);
              return (
                <li
                  key={item.icon}
                  className={`${s.item} ${item.label ? s.chip : s.logo} ${item.large ? s.chipLarge : ""}`}
                  style={{ "--x": x, "--y": y, "--mx": mx, "--my": my, "--i": i }}
                >
                  <span className={s.icon}>
                    <Image width={24} height={24} src={`/images/integrations/${item.icon}.svg`} alt={item.name ?? ""} />
                  </span>
                  {item.label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className={s.copy}>
          <p className="max-w-[23rem] text-body text-muted">{text}</p>
          <Button {...button} />
        </div>
      </div>
      </Container>
    </section>
  );
}
