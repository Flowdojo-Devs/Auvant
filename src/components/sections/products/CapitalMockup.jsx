import s from "./CapitalMockup.module.css";

const KPIS = [
  { label: "Total capital", value: "$240M", note: "across 6 entities" },
  { label: "Net debt / EBITDA", value: "2.1x", note: "-0.1 this quarter" },
  { label: "Liquidity", value: "$48M", note: "+3.2% vs plan" },
];
const MIX = [
  { label: "Debt", share: 48, color: "var(--color-green-dark)", light: true },
  { label: "Equity", share: 32, color: "var(--color-green)", light: true },
  { label: "Retained", share: 20, color: "var(--color-ready-bg)" },
];

const LINE = "M0 66C16 64 26 60 42 57S72 49 90 45S124 36 144 32S190 20 220 12";

/** The capital model window shown in the hero (illustrative figures). */
export default function CapitalMockup() {
  return (
    <div className={s.window}>
      <div className={s.bar}>
        <span className={s.lights}><i /><i /><i /></span>
        <p className={s.title}>MERIDIAN · CAPITAL MODEL</p>
        <span className={s.live}>LIVE</span>
      </div>

      <div className={s.body}>
        <span className={s.grid} aria-hidden="true" />

        <div className={s.kpis}>
          {KPIS.map((kpi, i) => (
            <div key={kpi.label} className={s.kpi} style={{ animationDelay: `${i * -0.9}s` }}>
              <p className={s.label}>{kpi.label}</p>
              <p className={s.value}><span data-count>{kpi.value}</span></p>
              <p className={s.note}>{kpi.note}</p>
              <i className={s.link} aria-hidden="true" />
            </div>
          ))}
        </div>

        <div className={s.panels}>
          <div className={s.card}>
            <p className={s.heading}>Capital composition</p>
            <div className={s.stack}>
              {MIX.map((part) => (
                <span key={part.label} className={s.segment} style={{ flexBasis: `${part.share}%` }}>
                  <span data-grow className={s.fill} style={{ background: part.color, color: part.light ? "#fff" : "var(--color-green-dark)" }}>
                    {part.share}%
                  </span>
                </span>
              ))}
            </div>
            <p className={s.legend}>{MIX.map((part) => <span key={part.label}>{part.label}</span>)}</p>
          </div>

          <div className={s.card}>
            <p className={s.heading}>Liquidity forecast</p>
            <svg className={s.chart} viewBox="0 0 220 84" fill="none" preserveAspectRatio="none">
              <defs>
                <linearGradient id="capital-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#65a358" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#65a358" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${LINE}V84H0Z`} fill="url(#capital-area)" className={s.area} />
              <path d="M0 62H220" className={s.floor} />
              <path d={LINE} pathLength="1" className={s.line} />
              <circle cx="220" cy="12" r="3" className={s.dot} />
            </svg>
            <p className={s.legend}><span>Today</span><span>12 months</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}
