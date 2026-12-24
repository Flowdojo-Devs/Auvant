import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import s from "./scenario.module.css";

/** Mono eyebrow, two-line heading (second line green) on the left, paragraph and buttons on the right. */
export function Header({ eyebrow, first, second, text, children, dark = false, split = true }) {
  return (
    <div className={`grid gap-6 ${split ? "large:grid-cols-2 large:items-end large:gap-20" : ""}`} fd-parent="">
      <div className="flex flex-col items-start gap-5">
        <Eyebrow tone={dark ? "light" : "dark"} className={`${s.mono} ${dark ? "text-white/60" : "text-muted"}`}>{eyebrow}</Eyebrow>
        <h2 fd-animate="heading-reveal" className={`heading-h2 max-w-[34rem] ${dark ? "text-white" : ""}`}>
          {first}{second && <><br /><span className={s.accent}>{second}</span></>}
        </h2>
      </div>
      {(text || children) && (
        <div className="flex flex-col items-start gap-6">
          {text && <p className={`max-w-[30rem] text-large ${dark ? "text-white/70" : "text-muted"}`}>{text}</p>}
          {children}
        </div>
      )}
    </div>
  );
}

export function Band({ tone = "plain", children, className = "" }) {
  const bg = tone === "dark" ? "bg-[#202327] text-white" : tone === "grey" ? "bg-background-secondary" : "";
  return (
    <section className={`${bg} py-14 md:py-20 large:py-24 ${className}`}>
      <Container className="flex flex-col gap-10 large:gap-14">{children}</Container>
    </section>
  );
}

/** A tinted dotted panel with a title and text under it. */
export function PanelItem({ tone, title, text, children, href }) {
  return (
    <div className="flex flex-col gap-5">
      <div className={`${s.panel} min-h-[19rem]`} data-tone={tone}>{children}</div>
      <div className="flex flex-col gap-2"><h3 className="heading-h5">{title}</h3><p className="max-w-[18rem] text-body text-muted">{text}</p></div>
    </div>
  );
}
