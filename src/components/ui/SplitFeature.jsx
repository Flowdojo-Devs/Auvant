"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./SplitFeature.module.css";


/**
 * A visual beside a title, text and checklist.
 *
 *   <SplitFeature variant="left" />   visual on the left (default)
 *   <SplitFeature variant="right" />  visual on the right
 *
 * Below the desktop breakpoint both variants stack with the visual first.
 */
export default function SplitFeature({ variant = "left", title, text, points = [], visual }) {
  const stage = useRef(null);
  const [seen, setSeen] = useState(false);

  // Animations inside the visual wait until it is well on screen.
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
    <article className="grid overflow-hidden rounded-lg border border-border medium:grid-cols-2" fd-parent="" fd-self="">
      <div ref={stage} data-late className={`${s.stage} ${seen ? "" : s.waiting} ${variant === "right" ? "medium:order-last" : ""}`}>
        <div className={s.dots} aria-hidden="true" />
        {visual}
      </div>

      <div className="flex flex-col justify-between gap-10 p-6 large:p-10">
        <div className="flex flex-col gap-4">
          <h3 className="heading-h3 max-w-[29.125rem] text-balance">{title}</h3>
          <p className="max-w-[30.375rem] text-body text-muted">{text}</p>
        </div>
        <ul className="flex flex-col gap-3">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-1.5 text-body text-muted">
              <Image width={24} height={24} src="/images/feature/check.svg" alt="" className="w-6 flex-none" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
