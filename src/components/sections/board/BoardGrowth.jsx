import s from "./BoardGrowth.module.css";

/**
 * Three financial documents feeding a growth chart (from the supplied SVG), inline so it can move:
 * the documents slide in one by one, the connector draws, the chart card rises and its lines are
 * drawn left to right. The cycle repeats; CSS animations pause while the section is off screen.
 */
export default function BoardGrowth() {
  return (
    <div className={s.scroll}>
      <svg className={s.svg} viewBox="0 0 1444 618" role="img" aria-label="Three financial documents (Q3 financials, covenant report and liquidity update) connected to a rising financial chart">
        <defs>
        <linearGradient id="bg-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#edf1ef" /><stop offset="1" stopColor="#e2e5e9" /></linearGradient>
        <linearGradient id="bg-dots-fade" x1="0" y1="0" x2="1" y2=".8"><stop stopColor="white" /><stop offset=".8" stopColor="black" /></linearGradient>
        <mask id="bg-dots-mask"><rect x="17" y="14" width="1410" height="590" fill="url(#bg-dots-fade)" /></mask>
        <pattern id="bg-dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".65" fill="#b3c0b8" opacity=".55" /></pattern>
        <linearGradient id="bg-paper" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#f8faf7" /></linearGradient>
        <linearGradient id="bg-area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#79a366" stopOpacity=".29" /><stop offset="1" stopColor="#79a366" stopOpacity=".018" /></linearGradient>
        <filter id="bg-shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="15" /></filter>
        <filter id="bg-small-shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="9" /></filter>
        <clipPath id="bg-wipe"><rect className={s.wipe} x="600" y="100" width="740" height="390" /></clipPath>
      </defs>
      <rect width="1444" height="618" fill="#f6f7f6"/>
        <rect x="17" y="14" width="1410" height="590" rx="13" fill="url(#bg-bg)" stroke="#e8edeb"/>
        <rect x="17" y="14" width="1410" height="590" rx="13" fill="url(#bg-dots)" mask="url(#bg-dots-mask)"/>

        
        <g>
          <path className={s.connect} pathLength="1" d="M480 351 H526 Q547 351 547 372 V394 Q547 414 567 414 H620" fill="none" stroke="#82a078" strokeWidth="1.8" strokeLinecap="round"/>
          <circle className={s.node} cx="538" cy="355" r="4.5" fill="#779b6b" stroke="#f4f7f3" strokeWidth="1.5"/>
        </g>

        
        <g>
          <g className={s.doc} style={{ animationDelay: "0.1s" }}>
            <rect x="75" y="82" width="285" height="285" rx="11" fill="#33483b" opacity=".14" filter="url(#bg-shadow)"/>
            <rect x="75" y="67" width="285" height="285" rx="11" fill="url(#bg-paper)" stroke="#e6ebe4"/>
            <text x="103" y="109">Q3 FINANCIALS</text>
            <g className={s.placeholder}>
              <rect x="103" y="140" width="145" height="6" rx="1.5"/>
              <rect x="103" y="160" width="115" height="6" rx="1.5"/>
              <rect x="103" y="180" width="136" height="6" rx="1.5"/>
              <rect x="103" y="200" width="95" height="6" rx="1.5"/>
              <rect x="103" y="245" width="164" height="6" rx="1.5"/>
              <rect x="103" y="265" width="125" height="6" rx="1.5"/>
              <rect x="103" y="285" width="106" height="6" rx="1.5"/>
            </g>
          </g>
          <g className={s.doc} style={{ animationDelay: "0.30000000000000004s" }}>
            <rect x="145" y="153" width="285" height="285" rx="11" fill="#33483b" opacity=".13" filter="url(#bg-small-shadow)"/>
            <rect x="145" y="138" width="285" height="285" rx="11" fill="url(#bg-paper)" stroke="#e7ebe5"/>
            <text x="173" y="180">COVENANT REPORT</text>
            <g className={s.placeholder}>
              <rect x="173" y="210" width="170" height="6" rx="1.5"/>
              <rect x="173" y="230" width="140" height="6" rx="1.5"/>
              <rect x="173" y="250" width="116" height="6" rx="1.5"/>
              <rect x="173" y="303" width="174" height="6" rx="1.5"/>
              <rect x="173" y="323" width="144" height="6" rx="1.5"/>
              <rect x="173" y="343" width="120" height="6" rx="1.5"/>
            </g>
          </g>
          <g className={s.doc} style={{ animationDelay: "0.5s" }}>
            <rect x="215" y="224" width="285" height="285" rx="11" fill="#33483b" opacity=".15" filter="url(#bg-shadow)"/>
            <rect x="215" y="209" width="285" height="285" rx="11" fill="url(#bg-paper)" stroke="#e4eae2"/>
            <path d="M445 209 H489 Q500 209 500 220 V229 H445Z" fill="#83a777"/>
            <text x="243" y="251">LIQUIDITY UPDATE</text>
            <path d="M243 280 H472 M243 322 H472 M243 364 H472 M243 406 H472" className={s.rule}/>
            <g className={s.placeholder}>
              <rect x="243" y="297" width="108" height="8" rx="1.6"/>
              <rect x="431" y="297" width="41" height="8" rx="1.6"/>
              <rect x="243" y="339" width="81" height="8" rx="1.6"/>
              <rect x="438" y="339" width="34" height="8" rx="1.6"/>
              <rect x="243" y="381" width="115" height="8" rx="1.6"/>
              <rect x="427" y="381" width="45" height="8" rx="1.6"/>
            </g>
            <circle cx="500" cy="351" r="4.5" fill="#719464"/>
          </g>
        </g>

        
        <g className={s.chart}>
          <rect x="576" y="90" width="787" height="443" rx="15" fill="#33483b" opacity=".12" filter="url(#bg-shadow)"/>
          <rect x="576" y="75" width="787" height="443" rx="15" fill="#fff" stroke="#e2e8e1"/>
          <g transform="translate(24.8 0) scale(.96 1)">
          <g fill="none" className={s.grid}>
            <path d="M620 133 H1318 M620 201 H1318 M620 269 H1318 M620 337 H1318 M620 405 H1318 M620 473 H1318"/>
            <path d="M620 133 V473 M853 133 V473 M1086 133 V473 M1318 133 V473" strokeDasharray="3 5"/>
            <path d="M620 473 H1318" stroke="#d4ddd1"/>
          </g>
          <path className={s.area} clipPath="url(#bg-wipe)" d="M620 414 L653 400 L686 393 L718 406 L752 372 L784 351 L817 372 L850 321 L882 309 L914 327 L947 287 L980 269 L1012 290 L1046 237 L1078 248 L1111 217 L1144 230 L1177 182 L1210 197 L1242 166 L1275 179 L1318 133 L1318 473 L620 473 Z" fill="url(#bg-area)"/>
          <path className={s.base} clipPath="url(#bg-wipe)" d="M620 414 L686 408 L752 395 L817 400 L882 367 L947 359 L1012 341 L1078 348 L1144 315 L1210 306 L1275 289 L1318 281" fill="none" stroke="#a8b7a4" strokeWidth="1.6" strokeDasharray="5 5" strokeLinecap="round" strokeLinejoin="round"/>
          <path className={s.line} clipPath="url(#bg-wipe)" d="M620 414 L653 400 L686 393 L718 406 L752 372 L784 351 L817 372 L850 321 L882 309 L914 327 L947 287 L980 269 L1012 290 L1046 237 L1078 248 L1111 217 L1144 230 L1177 182 L1210 197 L1242 166 L1275 179 L1318 133" fill="none" stroke="#6d9b60" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M574.1667 414 H620" stroke="#82a078" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
          <circle cx="620" cy="414" r="4.5" fill="#7fa76f" stroke="#fff" strokeWidth="1.5"/>
          <circle className={s.halo} cx="1318" cy="133" r="10" fill="#80a76e" fillOpacity=".16"/>
          <circle className={s.end} cx="1318" cy="133" r="5" fill="#67955a" stroke="#fff" strokeWidth="1.6"/>
          </g>
          <g textAnchor="middle" className={s.axes}>
            <text className={s.axis} x="1326" y="137">$120M</text>
            <text className={s.axis} x="1326" y="205">$100M</text>
            <text className={s.axis} x="1326" y="273">$80M</text>
            <text className={s.axis} x="1326" y="341">$60M</text>
            <text className={s.axis} x="1326" y="409">$40M</text>
            <text className={s.axis} x="1326" y="477">$20M</text>
            <text className={s.axis} x="620" y="492" textAnchor="start">Q1</text>
            <text className={s.axis} x="844" y="492">Q2</text>
            <text className={s.axis} x="1067" y="492">Q3</text>
            <text className={s.axis} x="1290" y="492" textAnchor="end">Q4</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
