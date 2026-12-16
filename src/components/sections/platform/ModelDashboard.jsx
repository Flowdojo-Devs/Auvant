import Image from "next/image";
import LiveChart from "../home/LiveChart";
import s from "./ModelDashboard.module.css";

const KPIS = [
  { label: "Net Debt/EBITDA", value: "2.1x", tag: "-0.1", note: "this quarter" },
  { label: "Liquidity", value: "$412M", tag: "+3.2%", note: "vs plan" },
  { label: "Covenant Headroom", value: "1.8x", tag: "Floor 1.5x", warn: true },
  { label: "Interest Cost", value: "-$4.2M", note: "Per year, if refinanced" },
];
const LEVELS = ["$450M", "$400M", "$350M", "$300M"];
const DATES = ["Sept 23", "Sept 29", "Oct 5", "Oct 11", "Oct 17", "Oct 23", "Oct 27"];

/** The capital model window. Its parent sets --u (one Figma pixel). */
export default function ModelDashboard() {
  return (
    <div className={s.window}>
      <div className={s.bar}>
        <span className={s.lights}><i /><i /><i /></span>
        <p className={s.title}>MERIDIAN · FY26 CAPITAL MODEL</p>
        <span className={s.live}>LIVE</span>
      </div>

      <div className={s.body}>
        <div className={s.kpis}>
          {KPIS.map((kpi) => (
            <div key={kpi.label} className={s.kpi}>
              <p className={s.muted}>{kpi.label}</p>
              <p className={s.value}><span data-count>{kpi.value}</span></p>
              <p className={s.row}>
                {kpi.tag && <span className={kpi.warn ? s.warn : s.tag}>{kpi.tag}</span>}
                {kpi.note && <span className={s.muted}>{kpi.note}</span>}
              </p>
            </div>
          ))}
        </div>

        <div className={s.card}>
          <div className={s.head}>
            <div>
              <p className={s.heading}>Liquidity Position</p>
              <p className={s.muted}>Actual vs. plan across all entities and bank accounts</p>
            </div>
            <span className={s.select}>Weekly<Image src="/images/hero/caret.svg" alt="" width={12} height={12} /></span>
          </div>

          <div className={s.summary}>
            <div>
              <p className={s.muted}>Available liquidity</p>
              <p className={s.row}>
                <span className={s.total} data-count>$412M</span>
                <span className={s.tag}>+3.2% vs plan</span>
              </p>
            </div>
            <p className={s.legend}><i />Actual<i />Plan</p>
          </div>

          <div className={s.chart}>
            {LEVELS.map((level) => (
              <p key={level} className={s.level}>{level}</p>
            ))}
            <p className={s.dates}>
              {DATES.map((date) => (
                <span key={date}>{date}</span>
              ))}
            </p>
            <LiveChart className={s.plot} width={562} />
          </div>
        </div>
      </div>
    </div>
  );
}
