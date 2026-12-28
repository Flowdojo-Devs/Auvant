import Image from "next/image";
import { rise } from "@/components/ui/rise";
import { Avatar, FOOTER, Head, Icon, SHELL } from "../home/WorkspaceCards";

// Cards for the Platform tabs 02-06 (Figma 156:6997, 156:7220, 156:7464, 156:7719, 156:7960).
const CARD = `${SHELL} w-full max-w-[29.375rem]`;
const NAME = "text-[0.6875rem] leading-[1.27] font-semibold text-primary";
const MUTED = "text-[0.6875rem] leading-[1.45] text-muted";
const KEY = "text-[0.65625rem] leading-[1.33] text-muted";
const AXIS = "text-[0.59375rem] leading-[1.26] text-[#8a948f]";
const CHIP = "flex items-center rounded-md bg-neutral-20 px-2 py-1 text-[0.65625rem] leading-[1.33] whitespace-nowrap text-[#38423e]";
const PILL = "flex items-center rounded-full bg-neutral-20 px-[0.5625rem] py-1 text-[0.65625rem] leading-[1.33] font-medium whitespace-nowrap text-[#56625d]";
const Note = ({ dot, children, end }) => (
  <div {...rise(6)} className={FOOTER}>
    <p className="flex items-center gap-[0.4375rem]">{dot ? <Icon src={dot} px={7} /> : null}{children}</p>
    {end}
  </div>
);
const Legend = ({ items }) => (
  <div className="flex items-center gap-[0.5625rem]">
    {items.map(([label, swatch]) => <span key={label} className="flex items-center gap-[0.3125rem] text-[0.65625rem] leading-[1.33] text-muted"><i className={swatch} />{label}</span>)}
  </div>
);

function Scenario() {
  return (
    <div {...rise(0)} className={CARD}>
      <Head title="Scenario Lab" sub="Refinance the 2028 notes · Meridian Holdings"><span className={PILL}>3 scenarios</span></Head>
      <div className="flex flex-col gap-3.5 px-4 pt-3.5 pb-4">
        <div {...rise(2)} className="flex flex-wrap items-center gap-1.5"><span className={KEY}>Stress drivers</span>{["Rates +100 bps", "Revenue −8%", "FX −5%"].map((c) => <span key={c} className={CHIP}>{c}</span>)}</div>
        <div {...rise(3)} className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-3"><p className="text-[0.6875rem] leading-[1.45] text-muted">Covenant headroom by quarter</p><Legend items={[["Upside", "h-[0.1875rem] w-3 rounded-sm bg-[#8bbb7c]"], ["Base", "h-[0.1875rem] w-3 rounded-sm bg-[#6e8a99]"], ["Stress", "h-[0.1875rem] w-3 rounded-sm bg-[#e39a62]"]]} /></div>
          <div className="relative h-[8.25rem]">
            {[["2.5×", 1], ["2.0×", 3.75], ["1.5×", 6.5]].map(([l, top]) => <p key={l} className={`${AXIS} absolute left-0 w-[1.875rem] text-right`} style={{ top: `${top}rem` }}>{l}</p>)}
            <Image src="/images/platform/scenario-lines.svg" alt="" width={402} height={132} className="absolute top-0 right-0 h-full w-[calc(100%-2.25rem)]" />
          </div>
          <div className={`${AXIS} relative h-3`}>
            {[["Q1 FY26", 2.25], ["Q3 FY26", 8.25], ["Q1 FY27", 15.5], ["Q3 FY27", 22.625]].map(([q, left]) => <span key={q} className="absolute top-0 whitespace-nowrap" style={{ left: `${left}rem` }}>{q}</span>)}
          </div>
        </div>
      </div>
      <Note dot="/images/platform/dot-orange.svg" end={<p className="font-semibold text-green-ink">Clears 1.5× floor</p>}>Lowest point: stress 1.6× in Q2 FY27</Note>
    </div>
  );
}

const KPIS = [["Net debt", "$3.1B", "−$0.2B this year", "text-green-ink"], ["Net debt / EBITDA", "2.1×", "Limit 3.5×", "text-muted"], ["Avg. cost of debt", "5.8%", "Fixed 72%", "text-muted"]];
const MATURITIES = [["2026", 150, 0.8625], ["2027", 300, 1.71875], ["2028", 1200, 6.875, "now"], ["2029", 450, 2.58125], ["2030", 600, 3.4375], ["2031", 400, 2.29375], ["2032", 0, 0], ["2033", 1200, 6.875, "next"]];

function Structure() {
  return (
    <div {...rise(0)} className={CARD}>
      <Head title="Capital Structure" sub="Meridian Holdings · model v14"><span className={`${PILL} gap-1.5 bg-green-pale text-green-ink`}><Icon src="/images/platform/dot-green.svg" px={6} />Live</span></Head>
      <div className="flex flex-col gap-4 px-4 pt-3.5 pb-4">
        <div {...rise(2)} className="flex whitespace-nowrap">
          {KPIS.map(([k, v, note, tone], i) => (
            <div key={k} className={`flex min-w-0 flex-1 flex-col gap-0.5 ${i ? "border-l border-border pl-3" : "pr-3"} ${i === 1 ? "pr-3" : ""}`}>
              <p className={KEY}>{k}</p><p className="text-[1.1875rem] leading-[1.16] font-semibold tracking-[-0.02em] text-primary">{v}</p><p className={`${KEY} ${tone}`}>{note}</p>
            </div>
          ))}
        </div>
        <div {...rise(3)} className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-3"><p className="text-[0.6875rem] leading-[1.45] text-muted">Debt maturities, $M</p><Legend items={[["Today", "size-2.5 rounded-[0.1875rem] bg-[#c9d5cf]"], ["2028 notes", "size-2.5 rounded-[0.1875rem] bg-[#e39a62]"], ["If refinanced", "size-2.5 rounded-[0.1875rem] border-[0.09375rem] border-dashed border-[#5fa755] bg-[#5fa75526]"]]} /></div>
          <div className="flex flex-col gap-[0.3125rem]">
            <div className="flex h-32 items-start gap-2 border-b border-[#e2e7e0]">
              {MATURITIES.map(([year, value, height, mark]) => (
                <div key={year} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
                  <p className={`text-[0.59375rem] leading-[1.47] font-semibold whitespace-nowrap ${mark === "now" ? "text-green" : mark === "next" ? "text-green-ink" : "text-[#38423e]"}`}>{value.toLocaleString("en-US")}</p>
                  {height ? <div className={`w-full rounded-t-[0.25rem] ${mark === "now" ? "bg-green" : mark === "next" ? "border-[0.09375rem] border-b-0 border-dashed border-[#5fa755] bg-[#5fa7551a]" : "bg-[#c9d5cf]"}`} style={{ height: `${height}rem` }} /> : null}
                </div>
              ))}
            </div>
            <div className={`${AXIS} flex gap-2 text-center`}>{MATURITIES.map(([year]) => <p key={year} className="min-w-0 flex-1">{year}</p>)}</div>
          </div>
        </div>
      </div>
      <Note dot="/images/platform/dot-green-footer.svg">Moving the 2028 notes to 2033 saves about $3.2M a year</Note>
    </div>
  );
}

const STAGES = [
  ["Brief", [["R&D portfolio review", "Kestrel", "PR", "12 Jan"], ["Supplier finance", "Northgate", "PR", "20 Jan"]]],
  ["Model", [["Carve-out, chemicals", "Meridian", "JO", "Q1 FY27"], ["Liquidity plan", "Halvorsen", "EM", "5 Dec"]]],
  ["Board", [["Refinance 2028 notes", "Meridian", "EM", "30 Oct", "hot"]]],
  ["Close", [["Working capital programme", "Northgate", "PR", "Closed", "done"]]],
];

function Pipeline() {
  return (
    <div {...rise(0)} className={CARD}>
      <Head title="Mandate Pipeline" sub="6 live mandates · Q4 FY26">
        <span className="flex items-center gap-1.5 rounded-[0.4375rem] border border-[#e2e7e0] px-[0.5625rem] py-1.5 text-[0.6875rem] leading-[1.27] whitespace-nowrap text-[#38423e]">All partners<Icon src="/images/platform/chevron.svg" px={10} /></span>
      </Head>
      <div className="px-4 pt-3.5 pb-4">
        <div className="grid grid-cols-2 items-start gap-2 small:flex">
          {STAGES.map(([stage, cards], i) => (
            <div key={stage} {...rise(2 + i * 0.5)} className="flex h-full min-w-0 flex-1 flex-col gap-1.5 rounded-[0.5625rem] small:h-[14.625rem] bg-[#f4f6f2] p-2">
              <p className="flex items-center justify-between text-[0.65625rem] leading-[1.33] font-semibold text-[#38423e]">{stage}<span className="flex size-[1.125rem] items-center justify-center rounded-full bg-white text-[0.625rem] font-medium text-[#56625d]">{cards.length}</span></p>
              {cards.map(([name, client, who, when, mark]) => (
                <div key={name} className={`flex flex-col gap-[0.4375rem] rounded-[0.4375rem] border bg-white p-2 ${mark === "hot" ? "border-green-soft shadow-[0_0_0_0.125rem_#5fa7552e]" : "border-[#e7ebe6] shadow-[0_0.125rem_0.375rem_-0.25rem_#141c1940]"}`}>
                  <div className="flex flex-col gap-0.5"><p className="text-[0.6875rem] leading-[1.27] font-semibold text-primary">{name}</p><p className="text-[0.625rem] leading-[1.4] text-muted">{client}</p></div>
                  <div className="flex items-center justify-between"><span className="flex size-[1.125rem] items-center justify-center rounded-full bg-avatar text-[0.46875rem] leading-none font-semibold text-green-deep">{who}</span><p className={`text-[0.59375rem] leading-[1.47] ${mark === "hot" ? "font-semibold text-[#9a4a12]" : mark === "done" ? "font-semibold text-green-ink" : "text-[#56625d]"}`}>{when}</p></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <Note dot="/images/platform/dot-orange.svg" end={<p>Updated today</p>}>Next: lender term sheets due in 3 days</Note>
    </div>
  );
}

const CONTENTS = [["Executive summary", "Signed", "ok"], ["Scenario analysis", "Sourced", "ok"], ["Capital structure", "Sourced", "ok"], ["Lender terms summary", "In review", "wait"], ["Model appendix v14", "Linked", "ok"]];

function Pack() {
  return (
    <div {...rise(0)} className={CARD}>
      <Head title="Board Pack · Q4 FY26" sub="Built from model v14"><span className={`${PILL} bg-green-pale text-green-ink`}>Ready for the board</span></Head>
      <div className="flex flex-col gap-4 px-4 pt-3.5 pb-4 small:flex-row">
        <div {...rise(2)} className="relative h-[12.25rem] w-[11.1875rem] flex-none">
          <div className="absolute top-1.5 left-1.5 h-[11.875rem] w-[10.8125rem] rounded-md border border-[#e2e7e0] bg-neutral-20" />
          <div className="absolute top-0 left-0 flex w-[10.8125rem] flex-col gap-1.5 rounded-md border border-[#e2e7e0] bg-white px-3 pt-3 pb-3.5">
            <div className="flex flex-col gap-1"><p className="text-[0.46875rem] leading-[1.33] font-semibold tracking-[0.08em] text-green-mid">DECISION BRIEF</p><p className="font-heading text-[0.8125rem] leading-[1.2] text-primary">Refinance the 2028 notes in Q1</p></div>
            {[8.5625, 7.25, 7.9375].map((w) => <i key={w} className="h-1 rounded-sm bg-[#edf0ec]" style={{ width: `${w}rem` }} />)}
            <div className="flex h-11 items-end gap-[0.3125rem] border-b border-[#e2e7e0] px-1 pt-1">{[[2.19, "bg-[#c9d5cf]"], [1.76, "bg-[#5fa755]"], [1.17, "bg-[#c9d5cf]"], [1.46, "bg-[#5fa755]"]].map(([h, c], i) => <i key={i} className={`flex-1 rounded-t-sm ${c}`} style={{ height: `${h}rem` }} />)}</div>
            <i className="h-1 w-[6.5rem] rounded-sm bg-[#edf0ec]" />
            <p className="flex items-center gap-1.5 pt-1"><span className="flex size-4 items-center justify-center rounded-full bg-avatar text-[0.4375rem] font-semibold text-green-deep">EM</span><span className="text-[0.5625rem] leading-[1.33] font-semibold text-green-ink">Signed</span></p>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <p className={`${KEY} leading-[1.43]`}>Contents</p>
          {CONTENTS.map(([name, status, tone], i) => (
            <div key={name} {...rise(3 + i * 0.5)} className={`flex items-center gap-2 py-[0.4375rem] ${i < 4 ? "border-b border-border" : ""}`}>
              <span className="w-4 flex-none text-[0.65625rem] leading-[1.43] text-[#8a948f]">{i + 1}</span>
              <p className="min-w-0 flex-1 text-[0.75rem] leading-[1.42] text-primary">{name}</p>
              <p className={`flex items-center gap-1 text-[0.65625rem] leading-[1.43] whitespace-nowrap ${tone === "ok" ? "text-green-ink" : "text-[#9a4a12]"}`}>{tone === "ok" ? <Icon src="/images/platform/check.svg" px={9} /> : null}{status}</p>
            </div>
          ))}
        </div>
      </div>
      <div {...rise(6)} className={FOOTER}><p className="flex items-center gap-[0.4375rem]"><span className="flex size-[1.375rem] items-center justify-center rounded-full bg-avatar text-[0.5625rem] font-semibold text-green-deep">EM</span>Signed by Elena Marchetti, lead partner</p><p>48 figures sourced</p></div>
    </div>
  );
}

const ROLES = [
  ["Board", "bg-green-pale text-green-ink", "View only", ["AK", "RS", "+7"]],
  ["Partners", "bg-primary text-[#f3e39a]", "Full access", ["EM", "JO", "+2"]],
  ["Deal team", "bg-[#fcebdd] text-[#9a4a12]", "Can edit", ["PR", "LB", "+4"]],
  ["Lender counsel", "bg-neutral-20 text-[#56625d]", "View · expires 30 Nov", ["TW", "+1"]],
];
const ACTIVITY = [["eye", "Lender counsel viewed Lender Agreements", "4 min ago", "bg-neutral-20"], ["upload", "James Okafor uploaded Valuation Model v14", "1 h ago", "bg-neutral-20"], ["block", "Download blocked for lender counsel", "2 h ago", "bg-[#fcebdd]"]];

function Room() {
  return (
    <div {...rise(0)} className={`${SHELL} w-full max-w-[25rem]`}>
      <div {...rise(1)} className="flex items-start justify-between gap-3 border-b border-border px-[0.85rem] pt-3 pb-2.5">
        <div className="flex flex-col"><p className="text-[0.71875rem] leading-[1.4] font-semibold text-primary">Data Room · Diligence Calder</p><p className="text-[0.585rem] leading-[1.45] text-muted">41 files · Meridian FY26 model</p></div>
        <span className="flex items-center gap-[0.32rem] rounded-full bg-neutral-20 px-[0.48rem] py-[0.21rem] text-[0.56rem] leading-[1.33] font-medium whitespace-nowrap text-[#56625d]"><Icon src="/images/platform/lock-grey.svg" px={9.36} />Encrypted · 4 roles</span>
      </div>
      <div className="flex flex-col gap-2.5 px-[0.85rem] pt-3 pb-3.5">
        <div className="flex flex-col gap-[0.425rem]">
          <p className="text-[0.56rem] leading-[1.43] text-muted">Who has access</p>
          <div {...rise(2)} className="grid grid-cols-2 gap-[0.425rem]">
            {ROLES.map(([role, tone, access, people]) => (
              <div key={role} className="flex items-center justify-between gap-1 rounded-[0.425rem] border border-[#e7ebe6] px-[0.53rem] py-[0.48rem]">
                <div className="flex min-w-0 flex-col gap-[0.21rem]"><span className={`w-fit rounded-full px-[0.425rem] py-[0.16rem] text-[0.56rem] leading-[1.33] font-medium whitespace-nowrap ${tone}`}>{role}</span><p className="text-[0.53rem] leading-[1.4] whitespace-nowrap text-muted">{access}</p></div>
                <div className="flex gap-[0.16rem]">{people.map((p) => <span key={p} className="flex size-[1.17rem] items-center justify-center rounded-full bg-avatar text-[0.425rem] font-semibold text-green-deep">{p}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-[0.425rem]">
          <p className="text-[0.56rem] leading-[1.43] text-muted">Activity</p>
          <div>
            {ACTIVITY.map(([icon, text, when, tone], i) => (
              <div key={text} {...rise(3 + i * 0.5)} className={`flex items-center gap-[0.48rem] py-[0.37rem] first:pt-0 ${i < 2 ? "border-b border-border" : "pb-0"}`}>
                <span className={`flex size-[1.38rem] flex-none items-center justify-center rounded-md ${tone}`}><Icon src={`/images/platform/${icon}.svg`} px={11.9} /></span>
                <p className="min-w-0 flex-1 text-[0.61rem] leading-[1.4] text-primary">{text}</p>
                <p className="text-[0.56rem] leading-[1.43] whitespace-nowrap text-[#8a948f]">{when}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div {...rise(5)} className="flex items-center justify-between gap-3 border-t border-border bg-neutral-15 px-[0.85rem] py-[0.53rem] text-[0.61rem] leading-[1.4] text-[#56625d]"><p>Every view, edit and export logged</p><p>Keys held per client</p></div>
    </div>
  );
}

const CARDS = { scenario: Scenario, structure: Structure, pipeline: Pipeline, pack: Pack, room: Room };

/** Tab visual for the Figma cards: <PlatformCard kind="scenario" />. */
export default function PlatformCard({ kind }) {
  const Card = CARDS[kind];
  return <Card />;
}
