"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import s from "./Story.module.css";

// how many words the green takes to settle into the text colour
const TAIL = 8;
const clamp = (value) => Math.min(1, Math.max(0, value));

/** Grey text that fills with green and then the text colour as the page scrolls. */
export default function ScrubText({ text, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const element = ref.current;
    const words = element.querySelectorAll("[data-word]");
    const paint = (progress) => {
      const front = progress * (words.length + TAIL);
      words.forEach((word, i) => {
        word.style.setProperty("--fill", clamp(front - i));
        word.style.setProperty("--settle", clamp((front - i - 1) / TAIL));
      });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(1);
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: "top 85%",
      end: "bottom 45%",
      scrub: true,
      onUpdate: (self) => paint(self.progress),
      onRefresh: (self) => paint(self.progress),
    });
    return () => trigger.kill();
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i} data-word className={s.word}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
