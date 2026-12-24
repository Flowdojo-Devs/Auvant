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

const ICONS = {
  person: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
};

/** Three icon-title-text points under a dark band: the same columns, icon size and text width on every page. */
export function Points({ items }) {
  return (
    <ul className="grid gap-x-8 gap-y-10 small:grid-cols-3" fd-parent="">
      {items.map((point) => (
        <li key={point.title} className="flex flex-col items-start gap-4">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-white/70" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[point.icon]} /></svg>
          <h3 className="heading-h5 text-white">{point.title}</h3>
          <p className="max-w-[16rem] text-body text-white/60">{point.text}</p>
        </li>
      ))}
    </ul>
  );
}
