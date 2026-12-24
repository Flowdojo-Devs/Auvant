import s from "./CapitalGrowth.module.css";

/**
 * Capital structure by entity next to a 12-month liquidity runway (illustrative figures), inline so it can move:
 * the cards slide in, each entity's bar fills in turn, the runway bars rise, the floor line draws and the
 * lowest-point card pops in. The cycle repeats; CSS animations pause while the section is off screen.
 */
export default function CapitalGrowth() {
  return (
    <div className={s.scroll}>
      <svg className={s.svg} viewBox="0 0 1444 618" role="img" aria-label="Capital structure split into debt, equity and retained earnings for three entities, next to a twelve-month liquidity forecast that stays above a $30M floor">
        <defs>
          <linearGradient id="cg-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#edf1ef" /><stop offset="1" stopColor="#e2e5e9" /></linearGradient>
          <linearGradient id="cg-fade" x1="0" y1="0" x2="1" y2=".8"><stop stopColor="white" /><stop offset=".8" stopColor="black" /></linearGradient>
          <mask id="cg-mask"><rect x="17" y="14" width="1410" height="590" fill="url(#cg-fade)" /></mask>
          <pattern id="cg-dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".65" fill="#b3c0b8" opacity=".55" /></pattern>
          <filter id="cg-shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="15" /></filter>
          <clipPath id="cg-bar"><rect x="105" y="189" width="465" height="26" rx="5" /></clipPath>
        </defs>
        <rect width="1444" height="618" fill="#f6f7f6" />
        <rect x="17" y="14" width="1410" height="590" rx="13" fill="url(#cg-bg)" stroke="#e8edeb" />
        <rect x="17" y="14" width="1410" height="590" rx="13" fill="url(#cg-dots)" mask="url(#cg-mask)" />

        <g className={s.connector}>
          <path className={s.connect} pathLength="1" d="M600 300 H640" stroke="#82a078" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <circle cx="600" cy="300" r="4.5" fill="#779b6b" stroke="#f4f7f3" strokeWidth="1.5" />
          <circle cx="640" cy="300" r="4.5" fill="#779b6b" stroke="#f4f7f3" strokeWidth="1.5" />
        </g>

        <g className={s.card} style={{ animationDelay: "0.1s" }}>
          <rect x="75" y="90" width="525" height="443" rx="15" fill="#33483b" opacity=".12" filter="url(#cg-shadow)" />
          <rect x="75" y="75" width="525" height="443" rx="15" fill="#fff" stroke="#e2e8e1" />
          <text x="105" y="117" className={s.lbl}>CAPITAL STRUCTURE</text>
          <text x="570" y="117" textAnchor="end" className={s.total}>$240M</text>
          <path d="M105 140 H570" stroke="#e8ece6" />
          <text x="105" y="175" className={s.lbl}>AMERICAS</text>
          <text x="570" y="175" textAnchor="end" className={s.val}>$112M</text>
          <g clipPath="url(#cg-bar)" transform="translate(0 0)">
          <rect className={s.seg} style={{ animationDelay: "0.5s" }} x="105.0" y="189" width="232.5" height="26" fill="#33483b"/>
          <rect className={s.seg} style={{ animationDelay: "0.62s" }} x="337.5" y="189" width="139.5" height="26" fill="#6d9b60"/>
          <rect className={s.seg} style={{ animationDelay: "0.74s" }} x="477.0" y="189" width="93.0" height="26" fill="#cfe5c5"/>
          </g>
          <text x="105" y="275" className={s.lbl}>EMEA</text>
          <text x="570" y="275" textAnchor="end" className={s.val}>$86M</text>
          <g clipPath="url(#cg-bar)" transform="translate(0 100)">
          <rect className={s.seg} style={{ animationDelay: "0.75s" }} x="105.0" y="189" width="209.2" height="26" fill="#33483b"/>
          <rect className={s.seg} style={{ animationDelay: "0.87s" }} x="314.2" y="189" width="162.8" height="26" fill="#6d9b60"/>
          <rect className={s.seg} style={{ animationDelay: "0.99s" }} x="477.0" y="189" width="93.0" height="26" fill="#cfe5c5"/>
          </g>
          <text x="105" y="375" className={s.lbl}>APAC</text>
          <text x="570" y="375" textAnchor="end" className={s.val}>$42M</text>
          <g clipPath="url(#cg-bar)" transform="translate(0 200)">
          <rect className={s.seg} style={{ animationDelay: "1.0s" }} x="105.0" y="189" width="241.8" height="26" fill="#33483b"/>
          <rect className={s.seg} style={{ animationDelay: "1.12s" }} x="346.8" y="189" width="130.2" height="26" fill="#6d9b60"/>
          <rect className={s.seg} style={{ animationDelay: "1.24s" }} x="477.0" y="189" width="93.0" height="26" fill="#cfe5c5"/>
          </g>
          <circle cx="107" cy="478" r="5" fill="#33483b" /><text x="120" y="482" className={s.axis}>DEBT</text>
          <circle cx="190" cy="478" r="5" fill="#6d9b60" /><text x="203" y="482" className={s.axis}>EQUITY</text>
          <circle cx="285" cy="478" r="5" fill="#cfe5c5" /><text x="298" y="482" className={s.axis}>RETAINED</text>
        </g>

        <g className={s.card} style={{ animationDelay: "0.3s" }}>
          <rect x="640" y="90" width="723" height="443" rx="15" fill="#33483b" opacity=".12" filter="url(#cg-shadow)" />
          <rect x="640" y="75" width="723" height="443" rx="15" fill="#fff" stroke="#e2e8e1" />
          <text x="670" y="117" className={s.lbl}>LIQUIDITY RUNWAY · 12 MONTHS</text>
          <path d="M1190 113 H1204" stroke="#e08a4b" strokeWidth="1.6" strokeDasharray="3 3" /><text x="1212" y="117" className={s.axis}>FLOOR $30M</text>
          <path d="M670 375.0 H1300 M670 300.0 H1300 M670 225.0 H1300 M670 150.0 H1300 " stroke="#e8ece6" fill="none" />
          <path d="M670 450 H1300" stroke="#d4ddd1" />
          <rect className={s.bar} style={{ animationDelay: "0.90s" }} x="670.0" y="296.2" width="36" height="153.8" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "0.98s" }} x="724.0" y="285.0" width="36" height="165.0" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "1.06s" }} x="778.0" y="303.8" width="36" height="146.2" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "1.14s" }} x="832.0" y="273.8" width="36" height="176.2" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "1.22s" }} x="886.0" y="255.0" width="36" height="195.0" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "1.30s" }} x="940.0" y="266.2" width="36" height="183.8" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "1.38s" }} x="994.0" y="243.8" width="36" height="206.2" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "1.46s" }} x="1048.0" y="232.5" width="36" height="217.5" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "1.54s" }} x="1102.0" y="247.5" width="36" height="202.5" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "1.62s" }} x="1156.0" y="217.5" width="36" height="232.5" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "1.70s" }} x="1210.0" y="202.5" width="36" height="247.5" rx="4" fill="#d3dcd0"/>
          <rect className={s.bar} style={{ animationDelay: "1.78s" }} x="1264.0" y="183.8" width="36" height="266.2" rx="4" fill="#6d9b60"/>
          <text x="688.0" y="474" textAnchor="middle" className={s.axis}>JAN</text>
          <text x="742.0" y="474" textAnchor="middle" className={s.axis}>FEB</text>
          <text x="796.0" y="474" textAnchor="middle" className={s.axis}>MAR</text>
          <text x="850.0" y="474" textAnchor="middle" className={s.axis}>APR</text>
          <text x="904.0" y="474" textAnchor="middle" className={s.axis}>MAY</text>
          <text x="958.0" y="474" textAnchor="middle" className={s.axis}>JUN</text>
          <text x="1012.0" y="474" textAnchor="middle" className={s.axis}>JUL</text>
          <text x="1066.0" y="474" textAnchor="middle" className={s.axis}>AUG</text>
          <text x="1120.0" y="474" textAnchor="middle" className={s.axis}>SEP</text>
          <text x="1174.0" y="474" textAnchor="middle" className={s.axis}>OCT</text>
          <text x="1228.0" y="474" textAnchor="middle" className={s.axis}>NOV</text>
          <text x="1282.0" y="474" textAnchor="middle" className={s.axis}>DEC</text>
          <text x="1348" y="378.0" textAnchor="end" className={s.axis}>$20M</text>
          <text x="1348" y="303.0" textAnchor="end" className={s.axis}>$40M</text>
          <text x="1348" y="228.0" textAnchor="end" className={s.axis}>$60M</text>
          <text x="1348" y="153.0" textAnchor="end" className={s.axis}>$80M</text>
          <path className={s.floor} pathLength="1" d="M670 337.5 H1300" stroke="#e08a4b" strokeWidth="1.6" strokeDasharray="5 5" fill="none" />
          <g className={s.pop}>
            <path d="M800 267 V304" stroke="#82a078" strokeWidth="1.4" />
            <circle cx="800" cy="304" r="4" fill="#67955a" stroke="#fff" strokeWidth="1.5" />
            <rect x="715" y="212" width="170" height="58" rx="10" fill="#33483b" opacity=".1" filter="url(#cg-shadow)" />
            <rect x="715" y="205" width="170" height="62" rx="10" fill="#fff" stroke="#e2e8e1" />
            <text x="733" y="228" className={s.axis}>LOWEST POINT</text>
            <text x="733" y="254" className={s.val}>$39M · held</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
