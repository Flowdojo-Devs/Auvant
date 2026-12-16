"use client";

import { useEffect, useId, useRef } from "react";
import useInView from "./useInView";

const WIDTH = 336;
const HEIGHT = 86;
const STEP = 8;
const MARKER_X = 171; // the "Oct 11" line

// Repeating market-like wiggle (deterministic, so server and client match).
const noise = (i) => Math.sin(i * 0.9) * 3 + Math.sin(i * 2.3 + 1) * 2 + Math.sin(i * 0.31) * 3.5;
// Overall upward trend of the plan line.
const trend = (x, width) => 62 - (x / width) * 50;

function series(time, width) {
  const offset = Math.floor(time);
  const shift = (time - offset) * STEP;
  return Array.from({ length: Math.ceil(width / STEP) + 2 }, (_, i) => {
    const x = i * STEP - shift;
    // blend between neighbouring samples so the trend does not jump
    return [x, trend(x, width) + noise(i + offset) - 2];
  });
}

const toPath = (points) => points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(2)}`).join("");

const yAt = (points, x) => {
  const i = points.findIndex(([px]) => px >= x);
  const [x0, y0] = points[i - 1];
  const [x1, y1] = points[i];
  return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
};

export default function LiveChart({ className, width = WIDTH }) {
  const svg = useRef(null);
  const line = useRef(null);
  const area = useRef(null);
  const dot = useRef(null);
  const time = useRef(0);
  const gradient = useId();
  const inView = useInView(svg);

  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    let last = performance.now();
    const tick = (now) => {
      // a queued frame can arrive after the page has been left, before cleanup runs
      if (!line.current) return;
      time.current += Math.min(now - last, 100) / 450; // one new sample every 450ms
      last = now;
      const points = series(time.current, width);
      const path = toPath(points);
      line.current.setAttribute("d", path);
      area.current.setAttribute("d", `${path}V${HEIGHT}H${points[0][0]}Z`);
      dot.current.setAttribute("cy", yAt(points, MARKER_X));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, width]);

  const initial = series(0, width);

  return (
    <svg ref={svg} className={className} viewBox={`0 0 ${width} ${HEIGHT}`} aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--color-green)" }} stopOpacity="0.35" />
          <stop offset="1" style={{ stopColor: "var(--color-green)" }} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path ref={area} d={`${toPath(initial)}V${HEIGHT}H${initial[0][0]}Z`} fill={`url(#${gradient})`} />
      <path ref={line} d={toPath(initial)} fill="none" style={{ stroke: "var(--color-green)" }} strokeWidth="0.8" />
      <path d={`M0 ${trend(0, width)}L${width} ${trend(width, width)}`} fill="none" style={{ stroke: "var(--color-primary)" }} strokeOpacity="0.6" strokeWidth="0.7" strokeDasharray="3 2" />
      <path d={`M${MARKER_X} 0V${HEIGHT}`} style={{ stroke: "var(--color-primary)" }} strokeWidth="0.8" strokeDasharray="2 2" />
      <circle ref={dot} cx={MARKER_X} cy={yAt(initial, MARKER_X)} r="3.5" style={{ fill: "var(--color-primary)", stroke: "var(--color-neutral-10)" }} />
    </svg>
  );
}
