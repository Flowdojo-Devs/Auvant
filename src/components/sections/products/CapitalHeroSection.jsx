import GradientHero from "../shared/GradientHero";
import CapitalMockup from "./CapitalMockup";
import s from "./CapitalHero.module.css";

// Props mirror the future Sanity fields.
export default function CapitalHeroSection({
  badge = { label: "New", text: "Capital Modelling" },
  heading = "Every capital decision starts with knowing where you stand.",
  text = "Bring your debt, equity, cash flow and financial commitments into one live capital model. Understand your position today and make decisions backed by the numbers.",
  buttons = [
    { text: "Book a Demo", link: "/contact", caret: true },
    { text: "Explore The Platform", link: "/platform" },
  ],
}) {
  const floaters = [
    {
      className: s.future,
      children: <p className={s.serif}>The future of capital, <i>today.</i></p>,
    },
    {
      className: s.headroom,
      children: (
        <>
          <p className={s.small}>Covenant headroom</p>
          <p className={s.big}><span data-count>1.8x</span></p>
          <p className={s.small}>Floor 1.5x</p>
        </>
      ),
    },
    {
      className: s.cash,
      children: (
        <>
          <p className={s.small}>Cash flow, 12 months</p>
          <p className={s.mid}><span data-count>+$12M</span></p>
        </>
      ),
    },
  ];

  return (
    <GradientHero
      badge={badge}
      heading={heading}
      text={text}
      buttons={buttons}
      floaters={floaters}
      visual={<CapitalMockup />}
      label="A capital model showing total capital, leverage, liquidity and capital composition"
    />
  );
}
