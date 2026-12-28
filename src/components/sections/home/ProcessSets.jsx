import Image from "next/image";
import { Icon } from "./WorkspaceCards";
import s from "./Process.module.css";

// Card sets 2 and 3 of "How it works" (Figma 156:8221 and 156:8379). Set 1 is ProcessCards.
const img = (name) => `/images/process/${name}`;
const CARD = "overflow-hidden rounded-[0.625rem] border border-[#141c190f] bg-white shadow-[0_1.5rem_2.75rem_-1.625rem_#10241680] text-[0.75rem] leading-[1.2] text-primary";
const CHIP = "flex h-5 items-center rounded-full bg-neutral-20 px-2 text-[0.65625rem] leading-none font-medium whitespace-nowrap text-[#56625d]";
const GREEN = "bg-green-pale text-green-ink";
const MUTED = "text-[0.6875rem] text-muted";

const Card = ({ icon, title, chip, tone = "", footer, children, className = "" }) => (
  <div className={`${CARD} ${className}`}>
    <div className="flex items-center justify-between gap-2 border-b border-border px-3.5 py-3">
      <p className="flex items-center gap-2 text-[0.8125rem] font-semibold"><Icon src={img(icon)} px={15} />{title}</p>
      <span className={`${CHIP} ${tone}`}>{chip}</span>
    </div>
    {children}
    <div className="flex items-center justify-between gap-3 border-t border-border bg-neutral-15 px-3.5 py-[0.5625rem] text-[0.71875rem] text-[#56625d]">{footer}</div>
  </div>
);
const Note = ({ dot, children }) => <p className="flex items-center gap-1.5"><Icon src={img(dot)} px={7} />{children}</p>;
const Sliders = [["Base rate", "4.25%", "s-track-1.svg"], ["Revenue, stress case", "−8%", "s-track-2.svg"], ["Refinancing spread", "+180 bps", "s-track-3.svg"]];
const BARS = [["Upside", "2.3×", "91.9%", "linear-gradient(90deg, #dcd47e, #8bbb7c)"], ["Base", "1.9×", "76.1%", "#6e8a99"], ["Stress", "1.4×", "55.9%", "#e39a62"]];

export function AssumptionsSet() {
  return (
    <div className="grid w-full max-w-[66rem] grid-cols-1 items-center gap-4 medium:grid-cols-[1fr_1.366fr_1fr] xlarge:gap-10">
      <Card icon="s-assump-icon.svg" title="Assumptions" chip="Editable" footer="Change one, every case updates">
        <div className="flex flex-col gap-3 px-3.5 pt-3 pb-[0.8125rem]">
          {Sliders.map(([label, value, track]) => (
            <div key={label} className="flex flex-col gap-[0.4375rem]">
              <p className="flex items-center justify-between gap-2 text-[0.78125rem]">{label}<b className="font-semibold">{value}</b></p>
              <div className="relative h-1"><Image src={img(track)} alt="" width={262} height={12} className={`${s.reveal} absolute inset-x-0 top-1/2 h-auto w-full -translate-y-1/2`} /></div>
            </div>
          ))}
        </div>
      </Card>
      <Card icon="s-scen-icon.svg" title="Scenarios" chip="3 Scenarios" footer={<><Note dot="s-dot-green.svg">Stress case still clears covenant</Note><b className="font-semibold text-green-ink">+0.15×</b></>}>
        <div className="flex flex-col gap-3 px-3.5 pt-3 pb-[0.8125rem]">
          <p className="flex items-center gap-2 rounded-lg bg-[#f4f6f2] px-2.5 py-2 text-[0.78125rem] font-medium"><Icon src={img("s-question.svg")} px={14} />What if we refinance the 2028 notes now?</p>
          <p className={`flex flex-wrap items-center justify-between gap-x-3 ${MUTED}`}>Debt service coverage · Q2 FY27<span className="text-[#9a4a12]">Covenant 1.25×</span></p>
          <div className="relative flex flex-col gap-[0.5625rem] text-[0.78125rem]">
            {BARS.map(([label, value, width, color]) => (
              <p key={label} className="flex items-center gap-2"><span className="w-11 flex-none">{label}</span><span className="h-2 flex-1 overflow-hidden rounded bg-[#eef1ed]"><i className={`${s.bar} block h-2 rounded`} style={{ width, background: color }} /></span><b className="w-9 flex-none text-right font-semibold">{value}</b></p>
            ))}
            <Image src={img("s-covenant.svg")} alt="" width={2} height={74} className="absolute -top-1 left-[69%] h-[4.625rem] w-0.5" style={{ width: "0.125rem" }} />
          </div>
        </div>
      </Card>
      <Card icon="s-intel-icon.svg" title="Auvant Intelligence" chip="Sourced" tone={GREEN} footer={<Note dot="s-dot-orange.svg">Awaiting partner review</Note>}>
        <div className="flex flex-col gap-2.5 px-3.5 pt-3 pb-[0.8125rem]">
          <p className="text-[0.75rem] leading-[1.35]">All three cases remain above the 1.25× floor, with the tightest headroom occurring in Q2 FY27 under the stress case, leaving a narrower margin of safety.</p>
          <div className="flex flex-wrap gap-[0.3125rem]">{["Debt schedule · v14", "Lender terms · p.12"].map((t) => <span key={t} className="flex h-[1.375rem] items-center rounded-md bg-neutral-20 px-2 text-[0.65625rem] whitespace-nowrap text-[#38423e]">{t}</span>)}</div>
        </div>
      </Card>
    </div>
  );
}

export function DecisionSet() {
  return (
    <div className="grid w-full max-w-[66rem] grid-cols-1 items-center gap-4 medium:grid-cols-[1fr_1.366fr_1fr] xlarge:gap-10">
      <Card icon="s-pack-icon.svg" title="Board Pack" chip="Sent" tone={GREEN} footer="Shared with 9 directors">
        <div className="flex flex-col gap-[0.4375rem] px-3.5 pt-3 pb-[0.8125rem] text-[0.78125rem]">
          {["Decision brief", "Scenario appendix", "Lender terms summary"].map((t) => <p key={t} className="flex items-center gap-2"><Icon src={img("s-check.svg")} px={14} />{t}</p>)}
        </div>
      </Card>
      <Card icon="s-decision-icon.svg" title="Decision" chip="Board Approved" tone={GREEN} footer={<><Note dot="s-dot-green.svg">Approved at board</Note><span>30 Oct 2026</span></>}>
        <div className="flex flex-col gap-[0.6875rem] px-3.5 pt-3 pb-[0.8125rem]">
          <p className="text-[0.90625rem] font-semibold">Refinance the 2028 notes in Q1</p>
          <div className="flex gap-2">
            {[["Interest saved", "$3.2M/year"], ["Payback", "15 months"]].map(([k, v]) => <div key={k} className="flex min-w-0 flex-1 flex-col gap-0.5 rounded-lg bg-[#f4f6f2] px-2.5 py-[0.5625rem]"><p className={MUTED}>{k}</p><p className="text-[0.9375rem] font-semibold whitespace-nowrap">{v}</p></div>)}
          </div>
          <div className="flex items-center gap-2.5">
            <span className="flex size-[1.875rem] flex-none items-center justify-center rounded-full bg-avatar text-[0.65625rem] font-semibold text-green-deep">EM</span>
            <p className="flex min-w-0 flex-1 flex-col gap-px"><b className="text-[0.78125rem] font-semibold">Elena Marchetti</b><span className={MUTED}>Lead partner</span></p>
            <span className={`${CHIP} ${GREEN}`}>Signed</span>
          </div>
        </div>
      </Card>
      <Card icon="s-track-icon.svg" title="Tracking vs. Plan" chip="On track" tone={GREEN} footer={<><span>Next review</span><span>in 14 days</span></>}>
        <div className="flex flex-col gap-1.5 px-3.5 pt-3 pb-[0.8125rem]">
          <p className={MUTED}>Interest cost, quarter to date</p>
          <p className="flex items-baseline gap-2 whitespace-nowrap"><b className="text-[1.375rem] font-semibold text-green-ink">−$0.8M</b><span className={MUTED}>vs plan</span></p>
          <Image src={img("s-chart.svg")} alt="" width={262} height={83} className={`${s.reveal} h-auto w-full`} />
          <div className="flex items-center gap-3 text-[0.65625rem] text-muted">
            {[["Actual", "s-swatch-actual.svg"], ["Plan", "s-swatch-plan.svg"]].map(([t, src]) => <span key={t} className="flex items-center gap-[0.3125rem]"><Image src={img(src)} alt="" width={14} height={2} style={{ width: "0.875rem", height: "0.125rem" }} />{t}</span>)}
          </div>
        </div>
      </Card>
    </div>
  );
}
