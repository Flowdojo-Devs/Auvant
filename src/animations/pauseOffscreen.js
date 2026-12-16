/**
 * Marks every <section> that is off screen with data-offscreen, so its CSS
 * animations are paused (see globals.css). JS-driven loops do their own check
 * with useInView.
 */
export const initPauseOffscreen = (container) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => target.toggleAttribute("data-offscreen", !isIntersecting));
  });
  container.querySelectorAll("section").forEach((section) => observer.observe(section));

  return () => {
    observer.disconnect();
    container.querySelectorAll("[data-offscreen]").forEach((section) => section.removeAttribute("data-offscreen"));
  };
};
