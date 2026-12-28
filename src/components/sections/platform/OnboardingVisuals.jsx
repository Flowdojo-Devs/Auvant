import Image from "next/image";
import { rise } from "@/components/ui/rise";
import s from "./Onboarding.module.css";

const icon = (name, size = 14) => <Image src={`/images/platform/${name}.svg`} alt="" width={size} height={size} className="flex-none" style={{ width: `${size / 16}rem` }} />;

const Ok = ({ children }) => (
  <span className="flex flex-none items-center gap-1 rounded-md bg-health-bg px-1.5 py-0.5 text-green">
    {icon("check-green")}
    {children}
  </span>
);

const FEEDS = [
  ["erp", "ERP", "left-1/2 top-[16.7%] -translate-x-1/2"],
  ["bank", "Treasury", "left-[13.2%] top-[64.7%]"],
  ["feeds", "Bank Feeds", "left-[67.1%] top-[64.7%]"],
];

/** Three feeds around the model: drawn on the design's 447 x 300 stage. */
export function ConnectVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className={s.orbit}>
        <svg viewBox="0 0 447 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="orbit-line" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#fbe558" stopOpacity="0" />
              <stop offset="0.5" stopColor="#f4bc1a" stopOpacity="0.6" />
              <stop offset="1" stopColor="#fbe558" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="orbit-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#f5ffeb" stopOpacity="0" />
              <stop offset="0.5" stopColor="#f5ffeb" />
              <stop offset="1" stopColor="#f5ffeb" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle className={s.ring} cx="224" cy="300" r="236" fill="none" stroke="url(#orbit-line)" />
          <circle className={s.ring} cx="224" cy="300" r="153" fill="url(#orbit-fill)" />
          <circle className={`${s.ring} ${s.dashed}`} cx="224" cy="300" r="153" fill="none" stroke="#719f46" strokeDasharray="4 4" />
          <g fill="var(--color-green-deep)">
            <circle className={s.pulse} cx="48" cy="142" r="4" />
            <circle className={s.pulse} cx="400" cy="142" r="4" />
          </g>
        </svg>
        <Image src="/images/platform/globe.webp" alt="" width={432} height={432} className={s.globe} />
        {FEEDS.map(([name, label, position], i) => (
          <div key={name} className={`absolute ${position}`} {...rise(i + 1)}>
            <p className={`${s.chip} flex items-center gap-1.5 rounded-md border border-border bg-white p-1.5 text-[0.75rem] leading-[1.167] whitespace-nowrap text-primary shadow-[0_0.25rem_0.5rem_#65656514]`}>
              {icon(name)}
              {label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const STEPS = 50;

export function ModelVisual() {
  return (
    <div className="flex w-full max-w-[28.125rem] flex-col gap-4 rounded-lg border border-border bg-white p-4" {...rise(0)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[1rem] leading-none font-medium tracking-[-0.02em] text-primary">Meridian Holdings · FY26</p>
        <span className="text-[0.875rem] leading-[1.143]">
          <Ok>v14 · live</Ok>
        </span>
      </div>
      <div className="flex flex-col gap-2 text-[0.625rem] leading-[1.2] text-muted capitalize">
        <div className="relative">
          <div className={s.steps}>
            {Array.from({ length: STEPS }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          {/* the finished steps fill over the grey ones */}
          <div className={`${s.steps} ${s.done} absolute inset-0`} data-grow>
            {Array.from({ length: STEPS }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>
        <p className="flex justify-between">
          <span>v1 · first pass</span>
          <span>v14 · checked with finance</span>
        </p>
      </div>
      <div className="flex border-t border-border pt-4 text-center">
        {[["2.1x", "Net debt / EBITDA"], ["$412M", "Liquidity"], ["1.8x", "Covenant headroom"]].map(([value, label]) => (
          <div key={label} className="flex flex-1 flex-col gap-0.5 border-l border-border first:border-l-0">
            <p className="text-[1.125rem] leading-[1.111] font-medium text-primary">
              <span data-count>{value}</span>
            </p>
            <p className="text-[0.75rem] leading-[1.333] text-muted">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// bar length as a share of the track; the dashed floor sits at 48%
const CASES = [
  ["Upside", "2.3×", "94%", "linear-gradient(90deg, var(--color-yellow), var(--color-green))"],
  ["Base", "1.9×", "79%", "var(--color-teal)"],
  ["Stress", "1.4×", "70%", "var(--color-orange)"],
];

export function StressVisual() {
  return (
    <div className="w-full max-w-[28.125rem] overflow-hidden rounded-lg border border-border bg-white text-[0.75rem] leading-[1.167] text-muted" {...rise(0)}>
      <div className="flex flex-col gap-3 p-4">
        <p className="flex items-center justify-center gap-1.5 rounded-md border border-background-secondary bg-[#fafafa] px-2.5 py-1.5">
          {icon("sparkle")}
          <span>
            What if we refinance the <b className="font-medium text-primary">2028</b> notes now?
          </span>
        </p>
        <p className="flex justify-between gap-3">
          Covenant headroom · Q2 FY27
          <span className="flex-none text-orange">Floor 1.5×</span>
        </p>
        <ul className="flex flex-col gap-2">
          {CASES.map(([name, value, length, color]) => (
            <li key={name} className="flex items-center gap-2">
              <span className="w-10 flex-none">{name}</span>
              <span className="relative h-1 flex-1 rounded-full bg-background-secondary">
                <span className={`${s.bar} block h-full rounded-full`} style={{ width: length, background: color }} data-grow />
                <span className={s.floor} />
              </span>
              <span className="w-6 flex-none text-right font-medium text-primary">
                <span data-count>{value}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background-secondary px-4 py-2.5">
        <p className="flex flex-wrap items-center gap-2">
          Source
          {["Debt schedule · v14", "Lender terms · p.12"].map((source) => (
            <span key={source} className="rounded-md border border-border bg-white px-1.5 py-0.5 text-[0.625rem] text-primary">
              {source}
            </span>
          ))}
        </p>
        <Ok>All Clear</Ok>
      </div>
    </div>
  );
}

export function DecideVisual() {
  return (
    <div className="flex w-full max-w-[21.875rem] flex-col gap-2 text-[0.625rem] leading-[1.4] text-muted">
      <div className="overflow-hidden rounded-lg border border-border bg-white shadow-[0_0.25rem_0.5rem_#82828214]" {...rise(0)}>
        <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2.5">
          <p className="text-[0.875rem] leading-none font-medium tracking-[-0.02em] text-black">Decision Brief</p>
          <span className="rounded-md bg-[#d2c4611a] px-1.5 py-0.5 text-[0.75rem] leading-[1.333] text-[#d2c461]">Ready for the Board</span>
        </div>
        <div className="flex flex-col gap-4 py-4">
          <div className="flex flex-col gap-0.5 px-4" {...rise(1)}>
            <p className="text-[0.75rem] leading-[1.333] font-medium text-primary">Refinance the 2028 notes in Q1</p>
            <p>
              Headroom <span className="text-primary">2.3×</span> by <b className="font-medium text-primary">Q2 FY27</b> · about <b className="font-medium text-primary">$4.2M</b> a year saved
            </p>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-border px-4 pt-4" {...rise(2)}>
            <p className="leading-[1.2]">
              <b className="block text-[0.6875rem] font-medium text-black">Elena Marchetti</b>
              Lead partner
            </p>
            <span className="text-[0.75rem] leading-[1.333]">
              <Ok>Signed</Ok>
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-white p-4 shadow-[0_0.25rem_0.5rem_#82828214]" {...rise(3)}>
        <p>
          <b className="block text-[0.875rem] leading-[1.143] font-medium text-primary">Tracked Against Plan</b>
          Liquidity <b className="font-medium text-primary">$412M</b> · <b className="font-medium text-primary">+3.2%</b> vs plan
        </p>
        <div className="w-[5rem] flex-none xsmall:w-[7.875rem]" data-grow>
          <Image src="/images/platform/sparkline.svg" alt="" width={126} height={32} className={`${s.spark} w-full`} />
        </div>
      </div>
    </div>
  );
}
