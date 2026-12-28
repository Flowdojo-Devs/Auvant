import Image from "next/image";
import { rise } from "@/components/ui/rise";

// The three cards for workspace tabs 02-04 (Figma 156:5935, 156:6176, 156:6389): a white card and a toast under it.
export const SHELL = "overflow-hidden rounded-[0.625rem] bg-white shadow-[0_1.875rem_3.75rem_-1.875rem_#00000099]";
const PILL = "flex h-[1.375rem] whitespace-nowrap items-center gap-1.5 rounded-full bg-neutral-20 px-[0.5625rem] text-[0.65625rem] leading-none font-medium text-[#56625d]";
export const FOOTER = "flex items-center justify-between gap-3 border-t border-border bg-neutral-15 px-4 py-2.5 text-[0.71875rem] leading-none text-[#56625d]";
const NAME = "text-[0.78125rem] leading-[1.2] font-semibold text-primary";
const SUB = "text-[0.65625rem] leading-[1.2] text-muted";

// The SVGs carry their own box; pin it in rem so the page's image rules cannot stretch them.
export const Icon = ({ src, px }) => <Image src={src} alt="" width={px} height={px} className="flex-none" style={{ width: `${px / 16}rem`, height: `${px / 16}rem` }} />;

export const Avatar = ({ children }) => <span className="flex size-6 flex-none items-center justify-center rounded-full bg-avatar text-[0.59375rem] leading-none font-semibold text-green-deep">{children}</span>;

export function Head({ title, sub, children }) {
  return (
    <div {...rise(1)} className="flex items-start justify-between gap-3 border-b border-border px-4 pt-3.5 pb-3">
      <div className="flex flex-col"><p className="text-[0.84375rem] leading-[1.2] font-semibold text-primary">{title}</p><p className="text-[0.6875rem] leading-[1.2] text-muted">{sub}</p></div>
      {children}
    </div>
  );
}

function Toast({ icon, tone, title, text }) {
  return (
    <div {...rise(6)}>
      <div className="flex items-center gap-2.5 rounded-[0.625rem] bg-white py-2.5 pr-4 pl-2.5 drop-shadow-[0_1.5rem_1.375rem_#000000a6]">
        <span className={`flex size-8 flex-none items-center justify-center rounded-lg ${tone}`}><Icon src={icon} px={16} /></span>
        <div className="flex flex-col"><p className={NAME}>{title}</p><p className="text-[0.6875rem] leading-[1.2] text-muted">{text}</p></div>
      </div>
    </div>
  );
}

const Frame = ({ children }) => <div className="relative flex w-full max-w-[30rem] flex-col items-end gap-4">{children}</div>;

const MANDATES = [
  ["Refinance 2028 notes", "Meridian Holdings", ["soft", "soft", "mid", "off"], "EM", "30 Oct"],
  ["Carve-out, specialty chemicals", "Meridian Holdings", ["soft", "mid", "off", "off"], "JO", "Q1 FY27"],
  ["R&D portfolio review", "Kestrel Pharmaceuticals", ["mid", "off", "off", "off"], "PR", "12 Jan"],
  ["Working capital programme", "Northgate Retail", ["soft", "soft", "soft", "soft"], "PR", "Closed"],
];
const STAGE = { soft: "bg-green-soft", mid: "bg-green-mid", off: "bg-[#eef1ed]" };
const ROW = "grid grid-cols-[minmax(0,1fr)_4.5rem_1.5rem_2.75rem] items-center gap-2 small:grid-cols-[minmax(0,1fr)_9rem_1.5rem_3.125rem] small:gap-3";

function Pipeline() {
  return (
    <Frame>
      <div {...rise(0)} className={`${SHELL} w-full`}>
        <Head title="Mandate Pipeline" sub="4 mandates · Q4 FY26">
          <span className="flex h-[1.625rem] items-center gap-1.5 whitespace-nowrap rounded-[0.4375rem] border border-border px-[0.5625rem] text-[0.6875rem] leading-none text-[#38423e]">All clients<Icon src="/images/workspace/chevron-down.svg" px={10} /></span>
        </Head>
        <div className="px-4 pt-3.5 pb-4">
          <div {...rise(2)} className={`${ROW} pb-2 text-[0.625rem] leading-none text-subtle`}>
            <p>Mandate</p>
            <p className="invisible grid grid-cols-4 gap-[0.1875rem] small:visible"><span>Brief</span><span>Model</span><span>Board</span><span>Close</span></p>
            <span />
            <p className="text-right">Next</p>
          </div>
          {MANDATES.map(([name, client, stages, who, next], i) => (
            <div key={name} {...rise(3 + i * 0.5)} className={`${ROW} border-t border-border py-2.5`}>
              <div className="flex min-w-0 flex-col"><p className={`${NAME} small:truncate`}>{name}</p><p className={SUB}>{client}</p></div>
              <div className="flex gap-[0.1875rem]">{stages.map((s, k) => <span key={k} className={`h-1.5 flex-1 rounded-[0.1875rem] ${STAGE[s]}`} />)}</div>
              <Avatar>{who}</Avatar>
              <p className={`text-right text-[0.6875rem] leading-none ${next === "Closed" ? "font-medium text-green-ink" : "text-[#56625d]"}`}>{next}</p>
            </div>
          ))}
        </div>
        <div {...rise(5)} className={FOOTER}><p>Owners and next dates on every mandate</p><p>Updated today</p></div>
      </div>
      <Toast icon="/images/workspace/calendar.svg" tone="bg-notice-soft" title="Next milestone" text="Lender term sheets due in 3 days" />
    </Frame>
  );
}

const QUESTIONS = [
  ["What if rates stay high for two more years?", "Stress case holds at 1.4×, above the 1.25× floor.", "Scenarios · p.4"],
  ["What does waiting cost us?", "About $3.2M a year in extra interest.", "Debt schedule · v14"],
  ["What do lenders need from us?", "Two quarters of forecasts and a signed term sheet.", "Lender terms · p.12"],
];

function Pack() {
  return (
    <Frame>
      <div {...rise(0)} className={`${SHELL} w-full`}>
        <Head title="Board Pack · Q4 FY26" sub="Meridian Holdings">
          <span className="flex h-[1.375rem] items-center rounded-full bg-green-pale px-[0.5625rem] text-[0.65625rem] leading-none font-medium text-green-ink">Partner signed</span>
        </Head>
        <div className="flex flex-col gap-3 px-4 pt-3.5 pb-4">
          <div {...rise(2)} className="flex items-center gap-2.5 rounded-lg bg-[#f4f6f2] px-3 py-2.5">
            <span className="flex h-9 w-[1.875rem] flex-none items-center justify-center rounded border border-border bg-white"><Icon src="/images/workspace/doc.svg" px={14} /></span>
            <div className="flex min-w-0 flex-col"><p className={NAME}>Refinance the 2028 notes in Q1</p><p className={SUB}>Recommendation · 12 pages · built from model v14</p></div>
          </div>
          <p {...rise(3)} className="text-[0.65625rem] leading-none text-muted">Questions the board will ask</p>
          <div>
            {QUESTIONS.map(([q, a, source], i) => (
              <div key={q} {...rise(3.5 + i * 0.5)} className={`flex items-start gap-2.5 py-2.5 first:pt-0.5 ${i < 2 ? "border-b border-border" : "pb-0"}`}>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5"><p className={NAME}>{q}</p><p className="text-[0.75rem] leading-[1.2] text-[#56625d]">{a}</p></div>
                <span className="flex h-[1.375rem] flex-none items-center rounded-md bg-neutral-20 px-2 text-[0.65625rem] leading-none whitespace-nowrap text-[#38423e]">{source}</span>
              </div>
            ))}
          </div>
        </div>
        <div {...rise(5)} className={FOOTER}><p className="flex items-center gap-2"><Avatar>EM</Avatar>Signed by Elena Marchetti, lead partner</p><p>28 Oct</p></div>
      </div>
      <Toast icon="/images/workspace/link.svg" tone="bg-green-pale" title="48 of 48 figures traced" text="Every number links back to its source" />
    </Frame>
  );
}

const FOLDERS = [
  ["Lender Agreements", "12 files · updated today", "Board"],
  ["Valuation Models", "8 files · v14", "Partners"],
  ["Board Papers · Q4", "5 files · signed", "Board"],
  ["Diligence · Calder", "41 files", "Deal team"],
];

function Room() {
  return (
    <Frame>
      <div {...rise(0)} className={`${SHELL} w-full`}>
        <Head title="Data Room" sub="Meridian · FY26 model">
          <span className={PILL}><Icon src="/images/workspace/lock.svg" px={11} />Encrypted · 4 roles</span>
        </Head>
        <div className="px-4 pt-3.5 pb-4">
          {FOLDERS.map(([name, meta, role], i) => (
            <div key={name} {...rise(2 + i * 0.5)} className={`flex items-center gap-2.5 py-[0.5625rem] first:pt-0 last:pb-0 ${i < 3 ? "border-b border-border" : ""}`}>
              <span className="flex size-8 flex-none items-center justify-center rounded-lg bg-green-pale"><Icon src="/images/workspace/folder.svg" px={15} /></span>
              <div className="flex min-w-0 flex-1 flex-col"><p className={NAME}>{name}</p><p className={SUB}>{meta}</p></div>
              <span className={`${PILL} justify-center`}>{role}</span>
            </div>
          ))}
        </div>
        <div {...rise(5)} className={FOOTER}><p>Every view, edit and export logged</p><p>Keys held per client</p></div>
      </div>
      <Toast icon="/images/workspace/eye.svg" tone="bg-notice-soft" title="Access logged" text="Lender counsel viewed Lender Agreements · 4 min ago" />
    </Frame>
  );
}

const CARDS = { pipeline: Pipeline, pack: Pack, room: Room };

/** Tab visual for the Figma cards: <WorkspaceCard kind="pipeline" />. */
export default function WorkspaceCard({ kind }) {
  const Card = CARDS[kind];
  return <Card />;
}
