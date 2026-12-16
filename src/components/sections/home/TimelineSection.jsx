"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import s from "./Timeline.module.css";


// Props mirror the future Sanity fields.
const STEPS = [
  {
    icon: "/images/timeline/file.svg",
    title: "Start from one version of the truth.",
    text: "Consolidate entities, business units and portfolios into one model, so every discussion starts from the same numbers.",
  },
  {
    icon: "/images/timeline/chats.svg",
    title: "Ask what the report doesn’t say.",
    text: "Question performance in plain language, trace every movement to its driver and dig into the signals worth acting on.",
  },
  {
    icon: "/images/timeline/chart.svg",
    title: "Stress-test every option.",
    text: "Compare funding, allocation and operating scenarios side by side, and see how one assumption ripples across the group.",
  },
  {
    icon: "/images/timeline/snowflake.svg",
    title: "Show your working.",
    text: "Every figure links to its source and every assumption is on record, so the board can challenge the logic before it commits.",
  },
];

// Share of the screen height that is scrolled for each step.
const SCROLL_PER_STEP = 0.5;

export default function TimelineSection({
  eyebrow = "How Teams Use Auvant",
  heading = "From scattered numbers to a decision you can defend.",
  description = "One connected workspace to understand performance, test the options and build the case your board will approve.",
  link = { text: "Explore The Platform", link: "#" },
  steps = STEPS,
}) {
  const section = useRef(null);
  const pinned = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);
  const [active, setActive] = useState(0);

  // The section is taller than its content; while the content sticks, the page
  // scroll becomes a 0-1 progress that moves the cards and picks the active step.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = section.current;
    const box = pinned.current;
    let top = 0;
    let length = 1;
    let frame = 0;

    const update = () => {
      frame = 0;
      const progress = Math.min(Math.max((top - root.getBoundingClientRect().top) / length, 0), 1);
      root.style.setProperty("--progress", progress);
      setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    const measure = () => {
      const header = document.querySelector("header")?.offsetHeight ?? 0;
      // stick under the navbar; content taller than the screen sticks by its bottom edge
      top = Math.min(header, window.innerHeight - box.offsetHeight);
      length = steps.length * SCROLL_PER_STEP * window.innerHeight;
      box.style.top = `${top}px`;
      root.style.minHeight = `${box.offsetHeight + length}px`;
      root.style.setProperty("--overflow", `${Math.max(track.current.offsetWidth - viewport.current.clientWidth, 0)}px`);
      ScrollTrigger.refresh();
      update();
    };

    // measure on the next frame, so resizing inside the callback cannot loop
    let pending = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(measure);
    });
    observer.observe(box);
    observer.observe(track.current);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(pending);
    };
  }, [steps.length]);

  return (
    <section ref={section} className={s.section} style={{ "--steps": steps.length }}>
      <div ref={pinned} className="sticky flex flex-col gap-10 py-12 md:py-16 large:gap-16 large:py-20">
        <Container className="flex flex-col gap-6 large:flex-row large:items-end large:justify-between large:gap-20" fd-parent="">
          <div className="flex flex-1 flex-col items-start gap-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[46.5rem]">{heading}</h2>
          </div>
          <div className="flex max-w-[28.5rem] flex-col items-start gap-6">
            <p className="text-large text-muted">{description}</p>
            <Button {...link} variant="link" caret />
          </div>
        </Container>

        <div ref={viewport} className={s.viewport} fd-parent="" fd-self="">
          <ol ref={track} className={`${s.track} gap-3 px-5 md:px-8 large:px-[max(5rem,calc((100vw-80rem)/2))]`}>
            {steps.map((step, index) => (
              <li key={step.title} aria-current={index === active ? "step" : undefined} className={`${s.step} ${index === active ? s.active : ""}`} style={{ "--i": index }}>
                <div className="flex items-center">
                  <span className={s.pill}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={s.line} />
                </div>
                <div className={s.card}>
                  <span className={s.icon}>
                    <Image loading="eager" src={step.icon} alt="" width="24" height="24" />
                  </span>
                  <div className="relative flex flex-col gap-3">
                    <h3 className="heading-h5 capitalize">{step.title}</h3>
                    <p className={s.text}>{step.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
