import s from "./BoardMockup.module.css";

const PAGES = [["01", "Agenda", true], ["02", "Financial summary", true, true], ["03", "Capital and liquidity", true], ["04", "Covenants and risk", true], ["05", "Decisions requested", false]];
const BARS = [38, 52, 46, 64, 58, 82];

/** The board pack window shown in the hero (illustrative figures). */
export default function BoardMockup() {
  return (
    <div className={s.window}>
      <div className={s.bar}>
        <span className={s.lights}><i /><i /><i /></span>
        <p className={s.title}>MERIDIAN · Q3 BOARD PACK</p>
        <span className={s.live}>DRAFT 4</span>
      </div>
      <div className={s.body}>
        <div className={s.rail}>
          <p>Contents · 38 pages</p>
          {PAGES.map(([n, name, done, on]) => (
            <span key={n} className={s.page} data-on={on ? "" : undefined}><b>{n}</b>{name}<i className={s.tick} data-wait={done ? undefined : ""} /></span>
          ))}
        </div>
        <div className={s.main}>
          <div className={s.head}><p className={s.h}>Financial summary</p><p className={s.sub}>Q3 FY27 · USD</p></div>
          <div className={s.kpis}>
            {[["Revenue", "$412M", "+6.8% vs plan"], ["EBITDA", "$96M", "+4.1% vs plan"], ["Liquidity", "$48M", "Floor held"]].map(([l, v, n]) => (
              <div key={l} className={s.kpi}><span>{l}</span><strong><span data-count style={{ fontSize: "inherit", color: "inherit", letterSpacing: "inherit", textTransform: "none" }}>{v}</span></strong><em>{n}</em></div>
            ))}
          </div>
          <div className={s.split}>
            <div className={s.card}><p className={s.sub}>EBITDA by quarter</p><div className={s.bars}>{BARS.map((h, i) => <span key={i} data-hi={i === 5 ? "" : undefined} style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }} />)}</div></div>
            <div className={s.card}><p className={s.sub}>Commentary</p><div className={s.lines}>
              <p><span className={s.src}>ERP</span>Revenue ahead on pricing</p>
              <p><span className={s.src}>Treasury</span>Cash above floor</p>
              <p><span className={s.src}>Bank</span>Facility undrawn</p>
            </div></div>
          </div>
        </div>
      </div>
    </div>
  );
}
