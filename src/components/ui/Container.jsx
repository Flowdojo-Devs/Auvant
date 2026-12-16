const SIZES = {
  small: "container-small",
  medium: "container-medium",
  large: "container-large",
  xlarge: "container-xlarge",
};

/**
 * Page container: a `padding-global` wrapper around a `container-*` div.
 *
 * - `size`: "small" | "medium" | "large" | "xlarge" (default) | "none" (no max-width container)
 * - `padded`: set to false to drop the `padding-global` wrapper (e.g. full-bleed layouts)
 * - `className`: classes for the inner container (grid, gap, space-y, ...)
 * - `wrapperClassName`: classes for the `padding-global` wrapper (e.g. "w-full")
 */
export default function Container({
  size = "xlarge",
  padded = true,
  className = "",
  wrapperClassName = "",
  children,
  ...props
}) {
  const containerClass = [SIZES[size], className].filter(Boolean).join(" ");
  const inner =
    containerClass ? (
      <div className={containerClass} {...props}>
        {children}
      </div>
    ) : (
      children
    );

  if (!padded) return inner;

  return (
    <div className={["padding-global", wrapperClassName].filter(Boolean).join(" ")}>
      {inner}
    </div>
  );
}
