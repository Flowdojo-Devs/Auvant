export const USE_CASES = [
  { title: "Refinancing", text: "Test terms and timing before you go to lenders." },
  { title: "Covenant monitoring", text: "See headroom move before it becomes a breach." },
  { title: "M&A funding", text: "Model how a deal changes leverage and liquidity." },
  { title: "Capital allocation", text: "Compare buybacks, capex and debt paydown." },
  { title: "Liquidity planning", text: "A 12-month cash view across every entity." },
  { title: "Rating preparation", text: "Know your ratios before the agency does." },
  { title: "Board reporting", text: "One consistent, sourced pack, every quarter." },
  { title: "Restructuring", text: "Map options and outcomes under pressure." },
];

export const SOURCES = ["ERP", "Treasury", "Banks", "Existing models"];

/** A labelled bar that fills once on screen. */
export function Bar({ label, value, share, color, light = false }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className={`flex justify-between text-caption ${light ? "text-white/70" : "text-muted"}`}><span>{label}</span><span>{value}</span></p>
      <span className={`flex rounded-xl ${light ? "bg-white/15" : "bg-background-secondary"}`}>
        <span data-grow className="block rounded-xl py-1" style={{ width: `${share}%`, background: color, transformOrigin: "left" }} />
      </span>
    </div>
  );
}

export function Check({ children, light = false }) {
  return (
    <li className={`flex items-center gap-2 text-body ${light ? "text-white/80" : "text-primary"}`}>
      <i className="inline-block h-4 w-4 flex-none rounded-full bg-green" />
      {children}
    </li>
  );
}

export function Pill({ children, on = false }) {
  return (
    <span className={`rounded-full border px-3 py-1.5 text-body ${on ? "border-green-dark bg-green-dark text-white" : "border-border bg-white text-muted"}`}>{children}</span>
  );
}
