import Image from "next/image";
import { rise } from "@/components/ui/rise";

const TONES = {
  green: "bg-health-bg text-green",
  dark: "bg-black text-[#fff080]",
  orange: "bg-[#f9731614] text-[#f97316]",
};

// "12 files · updated today": the numbers count up and are set darker
const withCounts = (text) =>
  text.split(/(\d+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="font-medium text-primary">
        <span data-count>{part}</span>
      </span>
    ) : (
      part
    ),
  );

/** One module's card: a title bar and four rows, entering one after another. */
export default function ModuleVisual({ title, badge, rows }) {
  return (
    <div {...rise(0)} className="w-full max-w-[27.875rem] overflow-hidden rounded-lg border border-border bg-white text-[0.75rem] leading-[1.333] text-muted">
      <div {...rise(1)} className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <p className="flex items-center gap-1.5 text-[0.875rem] font-medium tracking-[-0.02em] text-black">
          <Image src="/images/platform/lock.svg" alt="" width={16} height={16} className="w-4 flex-none" />
          {title}
        </p>
        <span className="flex-none rounded-md bg-[#eaf7ff] px-1.5 py-0.5 text-[#243641]">{badge}</span>
      </div>
      <ul>
        {rows.map(([icon, name, meta, tag, tone = "green"], i) => (
          <li key={name} {...rise(2 + i)}>
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="flex-none rounded-lg border border-border bg-white p-2 shadow-[0_0.25rem_0.5rem_#67676714]">
                  <Image src={`/images/platform/${icon}.svg`} alt="" width={16} height={16} />
                </span>
                <div className="flex flex-col gap-1">
                  <p className="text-[0.875rem] leading-none font-medium tracking-[-0.02em] text-black">{name}</p>
                  <p className="leading-[1.1]">{withCounts(meta)}</p>
                </div>
              </div>
              <span className={`flex-none rounded-md px-1.5 py-0.5 ${TONES[tone]}`}>{tag}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
