import Image from "next/image";
import LiveChart from "./LiveChart";
import s from "./HeroDashboard.module.css";

const img = (name) => `/images/hero/${name}`;
const Icon = ({ name, className = s.icon }) => <Image width={16} height={16} src={img(`${name}.svg`)} alt="" className={className} />;
const n = (value) => <span data-count>{value}</span>;

const DROPS = [
  { left: "2.6%", duration: 7, delay: -5 },
  { left: "31%", duration: 9, delay: -2 },
  { left: "68%", duration: 8, delay: -6.5 },
  { left: "95.2%", duration: 10, delay: -3 },
  { left: "97.6%", duration: 7.5, delay: -1 },
];

const MENU = [
  ["Main Menu", [["home", "Home"], ["inbox", "Inbox", "254"], ["tasks", "My Tasks", "254"], ["star", "Favorites"]]],
  ["Clients", [["portfolio", "Client Portfolio", null, true], ["engagements", "Engagements"], ["pipeline", "Mandate Pipeline"]]],
  ["Analysis", [["models", "Capital Models"], ["labs", "Scenario Labs"], ["benchmark", "Peer Benchmark"]]],
  ["Records", [["board", "Board Materials"], ["dataroom", "Data Room"]]],
];

const MIX = [
  ["Capital Structure", "$12.1M", "52%"],
  ["M&A and Valuation", "$8.6M", "52%"],
  ["Portfolio Strategy", "$6.7M", "50%"],
  ["Restructuring", "$5.7M", "42%"],
];

const CLIENTS = [
  ["check-off", "halvorsen", "Halvorsen Energy", "Energy", "Refina...", "$5.6M"],
  ["check-on", "meridian", "Meridian Holdings", "Industrials", "Capital...", "$12.6M"],
  ["check-off", "kestrel", "Kestrel Pharmaceuticals", "Healthcare", "Portfol...", "$2.7M"],
];

export default function HeroDashboard() {
  return (
    <div className={s.panel}>
      <div className={s.stage} role="img" aria-label="Auvant client portfolio dashboard">
        <Image width={1360} height={653} unoptimized priority src={img("panel-bg.webp")} alt="" className={s.backdrop} />
        {DROPS.map((drop) => (
          <span key={drop.left} className={s.drop} style={{ left: drop.left, animationDuration: `${drop.duration}s`, animationDelay: `${drop.delay}s` }}>
            <Image width={8} height={158} src={img("falling-line.svg")} alt="" />
          </span>
        ))}

        <div className={s.frame} aria-hidden="true">
          <DashboardApp />
        </div>
      </div>
    </div>
  );
}

const TAG_TONES = { Energy: s.tagEnergy, Healthcare: s.tagHealthcare };

// data-rise marks the blocks the closing section staggers in; --i is their order.
const rise = (i) => ({ "data-rise": true, style: { "--i": i } });

/** The app window itself. Its parent sets --u (one Figma pixel). */
export function DashboardApp() {
  return (
    <div className={s.app}>
      <div className={s.side} {...rise(0)}>
        <div className={s.sideHead}>
          <Icon name="logo" className={s.sideLogo} />
          <Icon name="sidebar" />
        </div>
        <div className={s.sideBody}>
          <div className={s.search}>
            <span className={s.row}><Icon name="search" />Search anything...</span>
            <span className={s.row}><Icon name="command" />K</span>
          </div>
          {MENU.map(([title, items]) => (
            <div key={title} className={s.group}>
              <p className={s.label}>{title}</p>
              {items.map(([icon, label, count, active]) => (
                <div key={label} className={active ? s.active : s.item}>
                  <span className={s.row}><Icon name={icon} />{label}</span>
                  {count ? <span className={s.count}>{n(count)}</span> : null}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className={s.main}>
        <div className={s.topbar} {...rise(1)}>
          <div className={s.crumb}>Clients <Icon name="crumb" /> <b>Client Portfolio</b></div>
          <div className={s.row}>
            <span className={s.control}><Icon name="filter" />Filter</span>
            <span className={s.control}><Icon name="upload" />Export</span>
            <Icon name="feedback" className={s.bell} />
            <span className={s.divider} />
            <span className={s.dark}><Icon name="plus" />New Mandate</span>
          </div>
        </div>

        <div className={s.content}>
          <div className={s.titleRow} {...rise(2)}>
            <div>
              <p className={s.title}>Client Portfolio</p>
              <p className={s.muted}>Every enterprise client under active advisory, with capital outcomes since engagement.</p>
            </div>
            <div className={s.tabs}>
              <span>30D</span><span>QTD</span><span className={s.tabOn}>YTD</span><span>FY</span>
            </div>
          </div>

          <div className={s.columns}>
            <div className={s.stack}>
              <div className={`${s.card} ${s.kpis}`} {...rise(3)}>
                <div className={s.kpi}>
                  <p>Capital Under Advisory</p>
                  <div>
                    <p className={s.kpiValue}>{n("$24.8B")}</p>
                    <p className={s.kpiNote}><span className={s.delta}>{n("+6.4%")}</span>vs last year</p>
                  </div>
                </div>
                <div className={s.kpi}>
                  <p>Active Mandates</p>
                  <div>
                    <p className={s.kpiValue}>{n("45")}</p>
                    <p className={s.kpiNote}><span className={s.delta}>{n("+12")}</span>new this quarter</p>
                  </div>
                </div>
                <div className={s.kpi}>
                  <p>Avg. ROIC Uplift</p>
                  <div>
                    <p className={s.kpiValue}>{n("+2.6 pts")}</p>
                    <p className={s.kpiNote}><span className={s.delta}>{n("+0.4")}</span><span>within <span className={s.strong}>{n("18")}</span> months</span></p>
                  </div>
                </div>
                <div className={s.kpi}>
                  <p>Board Decisions Pending</p>
                  <div>
                    <p className={s.kpiValue}>{n("12")}</p>
                    <p className={s.kpiNote}><span className={`${s.delta} ${s.deltaWarn}`}>{n("4 due")}</span><span>within <span className={s.strong}>{n("14")}</span> days</span></p>
                  </div>
                </div>
              </div>

              <div className={s.charts}>
                <div className={s.card} {...rise(4)}>
                  <div className={s.cardHead}>
                    <div>
                      <p className={s.cardTitle}>Capital Deployment</p>
                      <p className={s.cardSub}>Actual vs. plan across all client programs</p>
                    </div>
                    <span className={s.control}>Monthly<Icon name="caret" /></span>
                  </div>
                  <div className={s.total}>
                    <div>
                      <p className={s.muted}>Total capital deployed</p>
                      <p className={s.totalRow}><span className={s.big}>{n("$50M")}</span><span className={s.delta}>{n("+6.4% vs plan")}</span></p>
                    </div>
                    <div className={s.legend}>
                      <span><i style={{ background: "var(--color-chart-actual)" }} />Actual</span>
                      <span><i style={{ background: "var(--color-primary)" }} />Plan</span>
                    </div>
                  </div>
                  <div className={s.plot}>
                    {["$70M", "$50M", "$30M", "$10M"].map((label) => (
                      <p key={label} className={s.gridLine}>{label}</p>
                    ))}
                    <div className={s.months}>
                      {["Sept 23", "Sept 29", "Oct 5", "Oct 11", "Oct 17", "Oct 23", "Oct 27"].map((month) => (
                        <span key={month}>{month}</span>
                      ))}
                    </div>
                    <LiveChart />
                  </div>
                </div>

                <div className={s.card} {...rise(5)}>
                  <div className={s.cardHead}>
                    <div>
                      <p className={s.cardTitle}>Mandate Mix</p>
                      <p className={s.cardSub}>Advisory fees by mandate type YTD</p>
                    </div>
                  </div>
                  <div className={s.fees}>
                    <p className={s.muted}>Total Fees</p>
                    <p className={s.totalRow}><span className={s.big}>{n("$31.8M")}</span><span className={s.delta}>{n("+12.4%")}</span></p>
                  </div>
                  {MIX.map(([label, value, share], index) => (
                    <div key={label} className={s.mixRow}>
                      <p className={s.mixLabel}>{label}<span className={s.strong}>{n(value)}</span></p>
                      <div className={s.meter}>
                        <span className={s.meterFill} style={{ "--value": share, animationDelay: `${index * -0.7}s` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={s.card} {...rise(6)}>
                <div className={s.cardHead}>
                  <div>
                    <p className={s.cardTitle}>Clients</p>
                    <p className={s.cardSub}>Enterprise clients under active advisory, by most recent contact</p>
                  </div>
                  <span className={s.control}>Last Interaction<Icon name="caret" /></span>
                </div>
                <div className={`${s.tableRow} ${s.tableHead}`}>
                  <span>Trigger</span><span>Client</span><span>Sector</span><span>Mandate</span><span>Relationship</span><span>Last Touch</span><span>Fees TTM</span>
                </div>
                {CLIENTS.map(([check, logo, name, sector, mandate, fees]) => (
                  <div key={name} className={`${s.tableRow} ${check === "check-on" ? s.selected : ""}`}>
                    <Icon name={check} className={s.iconLg} />
                    <span className={s.client}><Image width={48} height={48} src={img(`${logo}.png`)} alt="" className={s.avatar} />{name}</span>
                    <span className={`${s.tag} ${TAG_TONES[sector] ?? ""}`}>{sector}</span>
                    <span>{mandate}</span>
                    <span className={s.row}><Icon name="signal" className={s.iconLg} />Very Strong</span>
                    <span>21 Oct 2026</span>
                    <span className={s.strong}>{n(fees)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={s.card} {...rise(7)}>
              <div className={s.cardHead}>
                <p className={s.cardTitle}>Client Record</p>
                <span className={s.row}>
                  <Icon name="expand" className={s.iconLg} />
                  <Icon name="export" className={s.iconLg} />
                  <Icon name="close" className={s.iconLg} />
                </span>
              </div>
              <div className={s.record}>
                <div className={s.who}>
                  <Image width={64} height={64} src={img("meridian.png")} alt="" className={s.whoLogo} />
                  <div>
                    <p className={s.cardTitle}>Meridian Holdings</p>
                    <p className={s.cardSub}>MHG · Industrials · London</p>
                  </div>
                </div>
                <p className={s.muted}>
                  Diversified industrial group with 14 operating entities across Europe and North America. Auvant advises the CFO office on capital structure and portfolio strategy.
                </p>
                <div className={s.rule} />
                <div className={s.facts}>
                  <p className={s.fact}>Relationship:<span><Icon name="signal" className={s.iconLg} />Very Strong</span></p>
                  <p className={s.fact}>Client Since:<span>March 2021</span></p>
                  <p className={s.fact}>Lead Partner:<span><Image width={32} height={32} src={img("partner.webp")} alt="" className={s.face} />Elena Marchetti</span></p>
                  <p className={s.fact}>Next Board:<span>30 Oct 2026</span></p>
                </div>
                <div className={s.rule} />
                <div className={s.stats}>
                  <div className={s.stat}>
                    <p>Enterprise Value</p>
                    <p className={s.kpiValue}>{n("$18.3B")}</p>
                    <p className={s.kpiNote}><span className={s.delta}>{n("+11.6%")}</span><span>since <span className={s.strong}>2021</span></span></p>
                  </div>
                  <div className={s.stat}>
                    <p>ROIC</p>
                    <p className={s.kpiValue}>{n("14.2%")}</p>
                    <p className={s.kpiNote}><span className={s.delta}>{n("+3.4 pts")}</span><span>since <span className={s.strong}>2021</span></span></p>
                  </div>
                  <div className={s.stat}>
                    <p>Net Debt/EBITDA</p>
                    <p className={s.kpiValue}>{n("2.1x")}</p>
                    <p>covenant <span className={s.strong}>{n("3.5×")}</span></p>
                  </div>
                  <div className={s.stat}>
                    <p>Fees TTM</p>
                    <p className={s.kpiValue}>{n("$4.2M")}</p>
                    <p><span className={s.strong}>{n("3")}</span> active mandates</p>
                  </div>
                </div>
                <div className={s.rule} />
                <p className={s.row}>See advisory hours by workstream<Icon name="arrow" /></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
