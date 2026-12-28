import Image from "next/image";
import s from "./Covenant.module.css";


export default function CovenantVisual() {
  return (
    <div className="relative flex w-full max-w-[30rem] flex-col items-center gap-4">
      <div data-rise="" style={{ "--step": 0 }} className="w-full overflow-hidden rounded-lg border border-border bg-white text-caption text-muted">
        <div data-rise="" style={{ "--step": 1 }} className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
          <div className="flex flex-col gap-1">
            <p className="text-[0.875rem] leading-none font-medium tracking-[-0.02em] text-primary">Covenant Headroom</p>
            <p>Meridian Holdings · senior notes</p>
          </div>
          <span className="rounded-md bg-watch-bg px-1.5 py-0.5 leading-[1.333] text-watch-text">Watch</span>
        </div>

        <div data-rise="" style={{ "--step": 2 }} className="flex flex-col gap-6 p-4">
          <p className="flex items-end gap-1">
            <span className="text-[1.5rem] leading-[1.167] font-medium tracking-[-0.02em] text-primary">
              <span data-count>1.8x</span>
            </span>
            <span>
              Down <b className="font-medium text-primary">0.2×</b> this quarter
            </span>
          </p>
          <div className="flex flex-col gap-2 text-small">
            <div className="relative flex rounded-xl bg-background-secondary">
              <span className={s.fill} />
              <span className={s.thumb} />
            </div>
            <p className="flex justify-between">
              <span>0x</span>
              <span className="text-orange">1.5x floor</span>
              <span>3.0x</span>
            </p>
          </div>
        </div>

        <div data-rise="" style={{ "--step": 3 }} className="flex justify-between gap-3 border-t border-border px-4 py-2.5">
          <p className="text-[0.875rem] leading-none font-medium tracking-[-0.02em] text-primary">Net Debt/EBITDA</p>
          <p>
            <b className="font-medium text-primary">
              <span data-count>2.1×</span>
            </b>{" "}
            of <b className="font-medium text-primary">3.5×</b> limit
          </p>
        </div>
      </div>

      <div data-rise="" style={{ "--step": 4.5 }} className="flex items-center gap-2 rounded-lg bg-white py-2 pr-3 pl-2">
        <Image width={64} height={64} src="/images/hero/partner.webp" alt="" className="w-8 flex-none rounded-md border border-border" />
        <div className="text-caption text-muted">
          <p className="mb-1 text-[0.875rem] leading-none font-medium tracking-[-0.02em] text-primary">Partner Notified</p>
          <p>Elena Marchetti · reviewing options</p>
        </div>
      </div>
    </div>
  );
}
