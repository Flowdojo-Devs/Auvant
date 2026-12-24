import Button from "@/components/ui/Button";
import Image from "next/image";
import Container from "@/components/ui/Container";
import s from "./GradientHero.module.css";

// Falling lines, like the closing call to action's: [left, top] as a share of the hero. Some hide on small screens.
const DROPS = [["6%", "12%", ""], ["17%", "46%", "hidden small:block"], ["30%", "20%", ""], ["68%", "14%", "hidden small:block"], ["79%", "42%", ""], ["90%", "18%", ""], ["94%", "58%", "hidden medium:block"]];

/**
 * The hero for product and other inner pages: a green gradient, a centred badge,
 * heading and buttons, a few falling lines, a product mock-up rising
 * from the bottom and small cards floating around it.
 *
 *   <GradientHero
 *     badge={{ label: "New", text: "Capital Modelling" }}
 *     heading="..."
 *     buttons={[{ text, link, caret }, { text, link }]}   first is white, second lime
 *     floaters={[{ className, children }]}                cards placed by the page's own css
 *     visual={<Mockup />}                                 the window in the middle
 *   />
 */
export default function GradientHero({ badge, heading, text, buttons = [], floaters = [], visual, label }) {
  return (
    <section className={s.hero}>
      <div className={s.rings} aria-hidden="true">
        {DROPS.map(([left, top, show], i) => (
          <span key={left} className={`${s.drop} ${show}`} style={{ left, top, animationDelay: `${i * -1.7}s` }}>
            <Image width={8} height={158} src="/images/hero/falling-line.svg" alt="" />
          </span>
        ))}
      </div>

      <Container className={s.top}>
        <div className={s.copy} fd-parent="">
          {badge && (
            <p className={s.badge}>
              <span>{badge.label}</span>
              {badge.text}
            </p>
          )}
          <h1 fd-animate="heading-reveal" className={`heading-h1 ${s.heading}`}>{heading}</h1>
          {text && <p className={s.text}>{text}</p>}
          {buttons.length > 0 && (
            <div className={s.buttons}>
              {buttons.map((button, i) => (
                <Button key={button.text} {...button} variant="secondary" className={i ? s.lime : ""} />
              ))}
            </div>
          )}
        </div>
      </Container>

      <div className={s.stage} fd-parent="" fd-self="">
        <div className={s.clip}>
          <div className={s.device} role="img" aria-label={label}>
            <div className={s.frame} aria-hidden="true">{visual}</div>
          </div>
        </div>
        {floaters.map((item, i) => (
          <div key={i} className={`${s.floater} ${item.className ?? ""}`} style={{ animationDelay: `${i * -2.1}s` }} aria-hidden="true">
            {item.children}
          </div>
        ))}
      </div>
    </section>
  );
}
