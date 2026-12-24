"use client";

import { useEffect, useRef } from "react";
import useInView from "../home/useInView";

const COUNT = 6500;
const SPEED = 0.00012; // radians per millisecond

// A dotted globe: points spread evenly over a sphere, thinned by a smooth pattern so they read as land.
const POINTS = (() => {
  const list = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < COUNT; i++) {
    const y = 1 - (i / (COUNT - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const lat = Math.asin(y);
    const lon = Math.atan2(Math.sin(theta), Math.cos(theta));
    const land = Math.sin(lon * 2 + 1) * Math.cos(lat * 2.5) + Math.sin(lon * 3.7 - lat * 2) * 0.7 + Math.cos(lon * 1.3 + lat * 4) * 0.4;
    list.push([Math.cos(theta) * ring, y, Math.sin(theta) * ring, land > 0.05 ? 1 : 0]);
  }
  return list;
})();

/** A slowly rotating dotted globe drawn on a canvas. It only runs while it is on screen. */
export default function Globe({ className = "" }) {
  const box = useRef(null);
  const canvas = useRef(null);
  const inView = useInView(box);

  useEffect(() => {
    if (!inView) return;
    const element = canvas.current;
    const context = element.getContext("2d");
    let frame = 0;
    let width = 0;
    let height = 0;
    let ratio = 1;
    let start = 0;
    let angle = 0.6;

    const size = () => {
      const rect = box.current.getBoundingClientRect();
      ratio = Math.min(2, window.devicePixelRatio || 1);
      width = rect.width;
      height = rect.height;
      element.width = width * ratio;
      element.height = height * ratio;
    };

    const draw = (time) => {
      start ||= time;
      angle += SPEED * 16;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      const radius = Math.min(width * 0.46, height * 0.5);
      const cx = width / 2;
      const cy = height * 0.52;
      const tilt = 0.35;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      for (const [x, y, z, land] of POINTS) {
        // spin around the vertical axis, then tip the globe toward the viewer
        const rx = x * cosA + z * sinA;
        const rz = -x * sinA + z * cosA;
        const ry = y * cosT - rz * sinT;
        const rz2 = y * sinT + rz * cosT;
        if (rz2 < -0.05) continue; // far side
        const depth = (rz2 + 0.05) / 1.05;
        context.globalAlpha = land ? 0.2 + depth * 0.75 : 0.05 + depth * 0.14;
        context.fillStyle = "#ffffff";
        context.beginPath();
        context.arc(cx + rx * radius, cy - ry * radius, land ? 0.6 + depth * 0.9 : 0.5 + depth * 0.4, 0, Math.PI * 2);
        context.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    size();
    frame = requestAnimationFrame(draw);
    const observer = new ResizeObserver(size);
    observer.observe(box.current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [inView]);

  return (
    <div ref={box} className={className} aria-hidden="true">
      <canvas ref={canvas} className="block h-full w-full" />
    </div>
  );
}
