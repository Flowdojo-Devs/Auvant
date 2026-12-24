import s from "./RefinancingTest.module.css";

/**
 * The refinancing test dashboard (from the supplied SVG), inline so it can move: the cards rise in,
 * the projected lines are drawn left to right, the bars fill and the end point and button pulse.
 * The whole cycle repeats; CSS animations pause while the section is off screen.
 */
export default function RefinancingTest() {
  return (
    <div className={s.scroll}>
      <svg className={s.svg} viewBox="0 0 1456 802" role="img" aria-label="Refinancing test: headroom of 2.05x under the refinancing case against 1.80x for the base case, ready for board review">
        <defs>
        <linearGradient id="rt-outer" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9efef" /><stop offset="1" stopColor="#e1e1e9" /></linearGradient>
        <linearGradient id="rt-chart-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6da65c" stopOpacity=".22" /><stop offset="1" stopColor="#6da65c" stopOpacity=".045" /></linearGradient>
        <linearGradient id="rt-dot-fade"><stop stopColor="white" /><stop offset=".55" stopColor="black" /></linearGradient>
        <mask id="rt-dot-mask"><rect x="23" y="42" width="1407" height="725" fill="url(#rt-dot-fade)" /></mask>
        <pattern id="rt-dots" patternUnits="userSpaceOnUse" width="9" height="9"><circle cx="2" cy="2" r=".65" fill="#bac8c8" opacity=".6" /></pattern>
        <filter id="rt-shadow" x="-10%" y="-10%" width="120%" height="130%"><feGaussianBlur stdDeviation="13" /></filter>
        <clipPath id="rt-wipe"><rect className={s.wipe} x="109" y="380" width="740" height="230" /></clipPath>
      </defs>
      <rect width="1456" height="802" fill="#f5f5f5"/>
        <rect x="23" y="42" width="1407" height="725" rx="12" fill="url(#rt-outer)"/>
        <rect x="23" y="42" width="1407" height="725" rx="12" fill="url(#rt-dots)" mask="url(#rt-dot-mask)"/>
        <rect x="49" y="81" width="1354" height="672" rx="14" fill="#3b494c" opacity=".08" filter="url(#rt-shadow)"/>
        <rect x="49" y="69" width="1354" height="672" rx="14" fill="#fff" stroke="#eeefef"/>

        <text x="86" y="132" fontSize="27" fontWeight="600" letterSpacing="-1">Refinancing test</text>
        <text x="86" y="157" className={s.label}>PRIMARY OUTCOME · COVENANT HEADROOM · 12 MONTHS</text>
        <circle className={s.live} cx="1331" cy="112" r="4.5" fill="#68a55c"/>
        <text x="1341" y="116" className={s.label}>LIVE</text>

        <g className={s.rise} style={{ animationDelay: "0.15s" }} aria-label="Key metrics">
          <rect className={s.card} x="86" y="182" width="310" height="123" rx="13"/>
          <text className={s.label} x="105" y="213">HEADROOM</text>
          <text className={`${s.metric} ${s.num}`} x="105" y="283">2.05x</text>
          <rect x="207" y="259" width="40" height="20" rx="4" fill="#edf5ed"/>
          <text x="227" y="273" className={s.positive} textAnchor="middle">+14%</text>

          <rect className={s.card} x="410" y="182" width="310" height="123" rx="13"/>
          <text className={s.label} x="429" y="213">NET DEBT / EBITDA</text>
          <text className={`${s.metric} ${s.num}`} x="429" y="283">2.0x</text>
          <rect x="509" y="259" width="32" height="20" rx="4" fill="#edf5ed"/>
          <text x="525" y="273" className={s.positive} textAnchor="middle">−0.1</text>

          <rect className={s.card} x="733" y="182" width="310" height="123" rx="13"/>
          <text className={s.label} x="752" y="213">COST OF DEBT</text>
          <text className={`${s.metric} ${s.num}`} x="752" y="283">6.2%</text>
          <rect x="847" y="259" width="33" height="20" rx="4" fill="#edf5ed"/>
          <text x="863.5" y="273" className={s.positive} textAnchor="middle">−0.4</text>

          <rect className={s.card} x="1057" y="182" width="310" height="123" rx="13"/>
          <text className={s.label} x="1076" y="213">ABOVE THE FLOOR</text>
          <text className={`${s.metric} ${s.num}`} x="1076" y="283">96%</text>
        </g>

        <g className={s.rise} style={{ animationDelay: "0.3s" }} aria-label="Projected headroom">
          <rect className={s.card} x="86" y="328" width="780" height="375" rx="13"/>
          <text x="109" y="363" className={s.label}>HEADROOM, PROJECTED</text>
          <path d="M696 359.5 H708" stroke="#999f9a" strokeWidth="1.4" strokeDasharray="3 3"/>
          <text x="713" y="363" className={s.label}>BASE</text>
          <path d="M762 359.5 H773" stroke="#659e55" strokeWidth="2"/>
          <text x="777" y="363" className={`${s.label} ${s.green}`} style={{ letterSpacing: "0.2px" }}>REFINANCE</text>

          
          <g stroke="#edf0ec" strokeWidth="1" fill="none">
            <path d="M109 392 H843 M109 442 H843 M109 492 H843 M109 542 H843 M109 592 H843"/>
            <path d="M369 392 V592 M603 392 V592" strokeDasharray="3 5"/>
          </g>

          
          <path className={s.area} clipPath="url(#rt-wipe)" fill="url(#rt-chart-fill)" d="M109 567 L141 555 L173 550 L206 561 L239 528 L274 509 L308 534 L340 512 L369 518 L405 485 L438 473 L472 493 L503 461 L536 447 L570 462 L603 440 L635 451 L668 424 L701 438 L735 449 L765 414 L803 400 L825 410 L843 389 L843 592 L109 592 Z"/>
          
          <path className={s.base} clipPath="url(#rt-wipe)" d="M109 567 L141 564 L173 567 L206 553 L239 556 L274 548 L308 550 L340 539 L369 542 L405 531 L438 537 L472 524 L503 529 L536 517 L570 520 L603 507 L635 515 L668 501 L701 504 L735 491 L765 496 L803 482 L825 485 L843 475" fill="none" stroke="#a4aca5" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" strokeLinejoin="round"/>
          <path className={s.best} clipPath="url(#rt-wipe)" d="M109 567 L141 555 L173 550 L206 561 L239 528 L274 509 L308 534 L340 512 L369 518 L405 485 L438 473 L472 493 L503 461 L536 447 L570 462 L603 440 L635 451 L668 424 L701 438 L735 449 L765 414 L803 400 L825 410 L843 389" fill="none" stroke="#659e55" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
          <circle className={s.end} cx="843" cy="389" r="4.5" fill="#659e55" stroke="white" strokeWidth="1.6"/>

          <text x="109" y="619" className={s.axis}>TODAY</text>
          <text x="369" y="619" className={s.axis} textAnchor="middle">Q2</text>
          <text x="603" y="619" className={s.axis} textAnchor="middle">Q3</text>
          <text x="843" y="619" className={s.axis} textAnchor="end">Q4</text>
        </g>

        <g className={s.rise} style={{ animationDelay: "0.45s" }} aria-label="Headroom by case">
          <rect className={s.card} x="880" y="328" width="487" height="196" rx="13"/>
          <text x="903" y="363" className={s.label}>HEADROOM BY CASE</text>
          <text x="903" y="395" className={s.case}>Base case</text>
          <text x="1343" y="395" className={s.caseValue}>1.80x</text>
          <rect className={s.track} x="903" y="404" width="440" height="7" rx="3.5"/>
          <rect className={s.bar} style={{ animationDelay: "0.9s" }} x="903" y="404" width="273" height="7" rx="3.5" fill="#d0d2d0"/>
          <text x="903" y="441" className={s.case}>Rates +100 bps</text>
          <text x="1343" y="441" className={s.caseValue}>1.45x</text>
          <rect className={s.track} x="903" y="449" width="440" height="7" rx="3.5"/>
          <rect className={s.bar} style={{ animationDelay: "1.15s" }} x="903" y="449" width="220" height="7" rx="3.5" fill="#d0d2d0"/>
          <text x="903" y="486" fontSize="16" fontWeight="600">Refinance</text>
          <text x="1343" y="486" className={s.caseValue}>2.05x</text>
          <rect className={s.track} x="903" y="495" width="440" height="7" rx="3.5"/>
          <rect className={s.bar} style={{ animationDelay: "1.4s" }} x="903" y="495" width="361" height="7" rx="3.5" fill="#68a55c"/>
        </g>

        <g className={s.rise} style={{ animationDelay: "0.6s" }} aria-label="Decision">
          <rect className={s.card} x="880" y="538" width="487" height="165" rx="13"/>
          <text x="903" y="574" className={s.label}>DECISION</text>
          <text x="903" y="599" fontSize="20" fontWeight="600" letterSpacing="-.5">Keep: Refinance</text>
          <text x="903" y="619" fontSize="11" letterSpacing=".45" fill="#205d46" style={{ fill: "#205d46" }}>FLOOR HELD · READY FOR REVIEW</text>
          <rect className={s.approve} x="903" y="633" width="440" height="48" rx="9" fill="#1e2529"/>
          <path d="M1033 657 l3.5 4 7-9" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          <text x="1050" y="663" fill="#fff" style={{ fill: "#fff" }} fontSize="16" fontWeight="500">Approve for the board</text>
        </g>
      </svg>
    </div>
  );
}
