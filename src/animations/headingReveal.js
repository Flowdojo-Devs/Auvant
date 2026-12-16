import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

/*
  fd-animate="heading-reveal" on a heading: each line is uncovered from left to
  right behind a green edge (styles in globals.css). The real text colour or
  gradient stays, and the split is undone once the heading has played.
*/
export const initHeadingReveal = (container) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  // An observer rather than ScrollTrigger: it needs no measured position, so
  // content that changes height higher up the page cannot leave a heading hidden.
  const playing = new Map();
  const seen = new WeakSet();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        seen.add(target);
        observer.unobserve(target);
        playing.get(target)?.play();
      });
    },
    { rootMargin: "0px 0px -20% 0px" },
  );

  container.querySelectorAll('[fd-animate="heading-reveal"]').forEach((heading) => {
    SplitText.create(heading, {
      // keeps the forced line breaks of `whitespace-pre-line` headings, where that applies
      reduceWhiteSpace: !getComputedStyle(heading).whiteSpace.startsWith("pre"),
      type: "lines",
      linesClass: "reveal-line",
      autoSplit: true, // re-split when fonts load or the width changes
      onSplit(split) {
        // a re-split must read the real gradient, not the "none" set last time
        heading.style.backgroundImage = "";
        const style = getComputedStyle(heading);
        const gradient = style.backgroundImage;
        const box = heading.getBoundingClientRect();
        const centred = style.textAlign === "center";

        split.lines.forEach((line) => {
          // `capitalize` skips the first letter of generated content, so the green
          // copy would sit out of line with the text: capitalise it here
          const text = line.textContent;
          line.dataset.text = style.textTransform === "capitalize" ? text.charAt(0).toUpperCase() + text.slice(1) : text;
          // the sweep should cover the words, not the empty rest of the row
          line.style.width = "fit-content";
          if (centred) line.style.marginInline = "auto";
        });

        // gradient headings: each line takes its own slice of the heading's gradient
        if (gradient !== "none") {
          split.lines.forEach((line) => {
            const at = line.getBoundingClientRect();
            Object.assign(line.style, {
              backgroundImage: gradient,
              backgroundSize: `${box.width}px ${box.height}px`,
              backgroundPosition: `${box.left - at.left}px ${box.top - at.top}px`,
              backgroundClip: "text",
              webkitBackgroundClip: "text",
            });
          });
          heading.style.backgroundImage = "none";
        }

        heading.style.visibility = "visible";

        const tween = gsap.fromTo(
          split.lines,
          { "--reveal": "0%" },
          {
            "--reveal": "160%",
            duration: 1.6,
            ease: "power1.inOut",
            stagger: 0.3,
            paused: true,
            onComplete: () => {
              split.revert();
              heading.style.backgroundImage = "";
            },
          },
        );
        playing.set(heading, tween);
        if (seen.has(heading)) tween.play();
        else observer.observe(heading);
        return tween;
      },
    });
  });

  return () => observer.disconnect();
};
