import { useId } from "react";
import s from "./Story.module.css";

const HEIGHT = 50;
// heights of the coloured ticks, repeating
const PATTERN = [24, 32, 24, 50];

/**
 * The ruler under a story card: grey at rest, fills with colour on hover.
 * `width` is the card width in the design; it keeps every ruler the same height.
 */
export default function CardScale({ width = 408 }) {
  const id = useId();
  const count = Math.round(width / 10.2);
  const x = (i) => ((i + 0.5) * width) / count;

  return (
    <svg className={s.scale} viewBox={`0 0 ${width} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        {[24, 32, 50].map((height) => (
          <linearGradient key={height} id={`${id}-${height}`} x1="0" y1={HEIGHT - height} x2="0" y2={HEIGHT} gradientUnits="userSpaceOnUse">
            <stop offset="0" style={{ stopColor: "var(--color-yellow)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-green)" }} />
          </linearGradient>
        ))}
      </defs>
      <g className={s.grey}>
        {Array.from({ length: count }, (_, i) => (
          <line key={i} x1={x(i)} x2={x(i)} y1="0" y2={HEIGHT} />
        ))}
      </g>
      <g className={s.green}>
        {Array.from({ length: count }, (_, i) => {
          const height = PATTERN[i % PATTERN.length];
          return <line key={i} x1={x(i)} x2={x(i)} y1={HEIGHT - height} y2={HEIGHT} stroke={`url(#${id}-${height})`} />;
        })}
      </g>
    </svg>
  );
}
