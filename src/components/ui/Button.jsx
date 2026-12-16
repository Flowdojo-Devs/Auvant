import Link from "next/link";

const VARIANTS = {
  primary: "button-primary",
  secondary: "button-secondary",
  link: "button-link",
};

/**
 * <Button text="Book a Demo" link="/contact" />
 * With `link` it renders a link, without it a <button>.
 */
export default function Button({ text, link, variant = "primary", size = "md", caret = false, type = "button", className = "", ...props }) {
  const classes = [VARIANTS[variant], size === "sm" && "button-sm", caret && "button-caret", className]
    .filter(Boolean)
    .join(" ");

  if (link) {
    return (
      <Link href={link} className={classes} {...props}>
        {text}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {text}
    </button>
  );
}
