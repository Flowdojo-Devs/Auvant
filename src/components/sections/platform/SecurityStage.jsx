"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./Security.module.css";

// Each connector is written from its dot on the ring out to the card, the way it is drawn.
const LINKS = [
  { line: "M153 145L117.1 108.6Q113.5 105 108.6 105H0", dot: [153, 145] },
  { line: "M153 317L117.1 353.4Q113.5 357 108.6 357H0", dot: [153, 317] },
  { line: "M397 145L433.2 108.5Q436.6 105 441.7 105H551", dot: [397, 145] },
  { line: "M397 317L433.2 353.5Q436.6 357 441.7 357H551", dot: [397, 317] },
];

const fade = [
  [0, "#719f46"],
  [0.175, "#fddd92"],
  [0.33, "#ffffff"],
  [0.67, "#ffffff"],
  [0.825, "#fddd92"],
  [1, "#719f46"],
];

export default function SecurityStage({ items }) {
  const ref = useRef(null);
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
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={s.wrap}>
      <div ref={ref} className={s.stage} data-seen={seen ? "" : undefined}>
        <div className={s.orbit} aria-hidden="true">
          <svg viewBox="0 0 551 462" className="block w-full overflow-visible" fill="none">
            <defs>
              <linearGradient id="sec-ring" x1="0" x2="1" y1="0" y2="0">
                {fade.map(([offset, color]) => (
                  <stop key={offset} offset={offset} stopColor={color} />
                ))}
              </linearGradient>
              <linearGradient id="sec-glow" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset="0.5" stopColor="#f5ffeb" />
                <stop offset="1" stopColor="#ffffff" />
              </linearGradient>
            </defs>
            <circle cx="275" cy="231" r="230.5" stroke="url(#sec-ring)" />
            <circle cx="275" cy="231" r="149.5" fill="url(#sec-glow)" />
            <circle className={s.dashed} cx="275" cy="231" r="149.5" stroke="url(#sec-ring)" strokeDasharray="4 4" />
            {LINKS.map(({ line, dot }, i) => (
              <g key={line} className={s.link} data-link={i} style={{ "--n": i }}>
                <path className={s.line} d={line} pathLength="1" />
                <circle className={s.dot} cx={dot[0]} cy={dot[1]} r="3.5" />
              </g>
            ))}
          </svg>
          <Image src="/images/platform/security-core.svg" alt="" width={232} height={267} className={s.core} />
        </div>

        <ul className={s.cards}>
          {items.map((item, i) => (
            <li key={item.title} className={s.slot} data-card={i} style={{ "--n": i }}>
              <div className={s.card}>
                <span className={s.icon}>
                  <Image src={`/images/platform/sec-${item.icon}.svg`} alt="" width={24} height={24} />
                </span>
                <div className={s.copy}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
