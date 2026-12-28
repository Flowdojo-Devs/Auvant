import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import g from "../shared/GradientHero.module.css";
import s from "./AiHero.module.css";
import StaticPhone from "./StaticPhone";

// [inset share of the rings box, start angle, seconds per turn]
const RINGS = [["0%", "20deg", "120s"], ["11%", "200deg", "90s"], ["22%", "80deg", "70s"], ["33%", "300deg", "110s"]];

/**
 * The Auvant AI hero, in the product-page style: green gradient, centred badge, heading and buttons, rings with dots,
 * small cards floating around the phone. The phone itself is the 3D model drawn by `PhoneCanvas` over the `[data-slot]` below;
 * while it rests here its lower part fades into the page (done by the canvas), like the reference.
 */
export default function AiHero() {
  return (
    <section aria-label="Auvant AI" className={g.hero}>
      <Container className={g.top}>
        <div className={g.copy} fd-parent="">
          <p className={g.badge}><span>New</span>Auvant AI</p>
          <h1 fd-animate="heading-reveal" className={`heading-h1 ${g.heading}`}>Ask your capital a question. Get an answer you can sign.</h1>
          <p className={g.text}>Auvant AI answers in plain English from your live capital model, shows where every figure came from, and has a senior partner review what reaches the board.</p>
          <div className={g.buttons}>
            <Button text="Book a Demo" link="/contact" variant="secondary" caret />
            <Button text="Explore The Platform" link="/platform" variant="secondary" className={g.lime} />
          </div>
        </div>
      </Container>

      <div className={s.stage}>
        <div className={s.rings} aria-hidden="true">
          {RINGS.map(([inset, angle, secs]) => (
            <span key={inset} className={s.ring} style={{ inset, "--a": angle, "--t": secs }}><i className={s.dot} /></span>
          ))}
        </div>
        <div data-slot="" className={s.slot}><StaticPhone n={0} priority className="[mask-image:linear-gradient(#000_50%,#0000_97%)]" /></div>
        <div className={`${g.floater} ${s.future}`} style={{ animationDelay: "0s" }} aria-hidden="true">
          <p className={s.serif}>Answers you can sign, <i>today.</i></p>
        </div>
        <div className={`${g.floater} ${s.answer}`} style={{ animationDelay: "-2.1s" }} aria-hidden="true">
          <p className={s.small}>Refinance headroom</p>
          <p className={s.big}>2.05x</p>
          <p className={s.small}>Floor 1.5x</p>
        </div>
        <div className={`${g.floater} ${s.sources}`} style={{ animationDelay: "-4.2s" }} aria-hidden="true">
          <p className={s.small}>Figures with a source</p>
          <p className={s.mid}>100%</p>
        </div>
      </div>
    </section>
  );
}
