import GradientHero from "../shared/GradientHero";
import BoardMockup from "./BoardMockup";
import s from "../products/CapitalHero.module.css";

// Props mirror the future Sanity fields. Floaters reuse the Capital Modelling hero's placement and type styles.
export default function BoardHeroSection({
  badge = { label: "New", text: "Board Materials" },
  heading = "Board packs your directors can read, trust and act on.",
  text = "Auvant drafts the pack from your live capital model, ties every figure to its source and puts the decision in front of the board. A senior partner reviews it before it goes out.",
  buttons = [
    { text: "Book a Demo", link: "/contact", caret: true },
    { text: "Explore The Platform", link: "/platform" },
  ],
}) {
  const floaters = [
    { className: s.future, children: <p className={s.serif}>Every number, <i>sourced.</i></p> },
    { className: s.headroom, children: (<><p className={s.small}>Figures traced to source</p><p className={s.mid}><span data-count>214/214</span></p><p className={s.small}>Checked before release</p></>) },
    { className: s.cash, children: (<><p className={s.small}>Pack status</p><p className={s.mid}><span data-count>38</span> of 40</p><p className={s.small}>pages approved</p></>) },
  ];
  return <GradientHero badge={badge} heading={heading} text={text} buttons={buttons} floaters={floaters} visual={<BoardMockup />} label="A board pack with a contents list and a financial summary page" />;
}
