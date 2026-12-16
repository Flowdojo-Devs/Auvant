"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HEIGHT = "1.1em";

// Splits "$187.50" into static characters and rolling digit columns.
const columns = (value) => {
  let digit = 0;
  return [...value].map((char) => {
    if (!/\d/.test(char)) return { char };
    const up = digit % 2 === 0; // neighbouring columns roll opposite ways
    // later columns make more full turns before landing
    const loops = Array.from({ length: Math.min(digit, 3) * 10 }, (_, n) => n % 10);
    const numbers = [...loops, ...Array.from({ length: Number(char) + 1 }, (_, n) => n)];
    if (!up) numbers.reverse();
    const last = -((numbers.length - 1) / numbers.length) * 100;
    digit += 1;
    return { char, numbers, from: up ? 0 : last, to: up ? last : 0 };
  });
};

/**
 * <Odometer value="$187.50" />: digits roll into place once on screen.
 * Give it `key={value}` to roll again when the value changes.
 */
export default function Odometer({ value, duration = 2.5 }) {
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
      root.current.querySelectorAll("[data-from]").forEach((strip, i) => {
        // y: 0 clears the resting position set in the markup
        timeline.fromTo(strip, { y: 0, yPercent: Number(strip.dataset.from) }, { y: 0, yPercent: Number(strip.dataset.to), duration, ease: "power3.out" }, i * 0.1);
      });
    }, root);
    return () => context.revert();
  }, [value, duration]);

  return (
    <span ref={root}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex" style={{ lineHeight: HEIGHT }}>
        {columns(value).map(({ char, numbers, from, to }, i) =>
          numbers ? (
            // the column is as wide as the digit it lands on, so the spacing stays natural
            <span key={i} className="relative block [clip-path:inset(0_-0.15em)]" style={{ height: HEIGHT }}>
              <span className="invisible">{char}</span>
              <span data-from={from} data-to={to} className="absolute inset-x-0 top-0 block" style={{ transform: `translateY(${to}%)` }}>
                {numbers.map((number, n) => (
                  <span key={n} className="flex justify-center" style={{ height: HEIGHT }}>
                    {number}
                  </span>
                ))}
              </span>
            </span>
          ) : (
            // a leading symbol such as "$" gets some air before the first digit
            <span key={i} className={`whitespace-pre ${i === 0 && !/[a-z]/i.test(char) ? "mr-[0.08em]" : ""}`}>
              {char}
            </span>
          ),
        )}
      </span>
    </span>
  );
}
