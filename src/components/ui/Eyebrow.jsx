export default function Eyebrow({ as: Component = "p", tone = "dark", icon = true, className = "", children }) {
  const classes = ["eyebrow", icon && "eyebrow-icon", tone === "light" && "eyebrow-light", className]
    .filter(Boolean)
    .join(" ");

  return <Component className={classes}>{children}</Component>;
}
