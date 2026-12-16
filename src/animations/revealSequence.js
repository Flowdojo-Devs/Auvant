import gsap from "gsap";

/*
  Entrance sequence, by attribute:
    fd-parent            the block's children rise and fade in, one after another
                         (a value sets the travel in px; default 50, mobile 30)
    fd-parent fd-self    the block moves as one (images, panels, accordions)
    fd-delay="0.3"       extra wait in seconds
    fd-stagger="0.1"     gap between children (default 0.2)
    fd-start="top 90%"   where on screen it starts (default "top 80%")
    fd-mobile            only animate below 62rem
  Within a section the blocks queue up, and nothing starts until 0.2s after the
  heading (fd-animate="heading-reveal") has begun.
*/
const HEADING = '[fd-animate="heading-reveal"]';
const AFTER_HEADING = 0.2;

const number = (element, name, fallback) => {
  const value = parseFloat(element.getAttribute(name));
  return Number.isNaN(value) ? fallback : value;
};

/* Everything around a heading: its siblings, at each level up to the wrapper. */
const aroundHeading = (wrapper, heading) => {
  const others = [];
  for (let node = heading; node !== wrapper; node = node.parentElement) {
    others.push(...Array.from(node.parentElement.children).filter((child) => child !== node));
  }
  return others.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
};

export const initRevealSequence = (container) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const mobile = window.matchMedia("(max-width: 61.99875rem)").matches;
  const tweens = [];
  const observers = new Map();
  const nextFree = new WeakMap(); // section -> time its next block may start

  const play = (block) => {
    const section = block.closest("section") ?? block;
    const heading = block.querySelector(HEADING);
    const targets = block.hasAttribute("fd-self") ? [block] : heading ? aroundHeading(block, heading) : Array.from(block.children);
    block.dataset.fdDone = "";
    if (!targets.length) return;

    const now = gsap.ticker.time;
    const stagger = number(block, "fd-stagger", 0.2);
    const wait = section.querySelector(HEADING) ? AFTER_HEADING : 0;
    const start = Math.max(now + wait, nextFree.get(section) ?? 0) + number(block, "fd-delay", 0);
    nextFree.set(section, start + targets.length * stagger);

    // what sits above the heading only fades: rising into place would cross it
    const travel = number(block, "fd-parent", mobile ? 30 : 50);
    const y = (_, target) => (heading?.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_PRECEDING ? 0 : travel);

    tweens.push(
      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        { y: 0, opacity: 1, delay: start - now, stagger, duration: 0.6, ease: "power1.inOut", clearProps: "transform" },
      ),
    );
  };

  // observers rather than ScrollTrigger, as for headings: no measured positions to go stale
  const observe = (block) => {
    const line = parseFloat(block.getAttribute("fd-start")?.split(" ")[1]) || 80;
    if (!observers.has(line)) {
      observers.set(
        line,
        new IntersectionObserver(
          (entries, observer) => {
            entries.forEach(({ isIntersecting, target }) => {
              if (!isIntersecting) return;
              observer.unobserve(target);
              play(target);
            });
          },
          { rootMargin: `0px 0px -${100 - line}% 0px` },
        ),
      );
    }
    observers.get(line).observe(block);
  };

  container.querySelectorAll("[fd-parent]").forEach((block) => {
    if (block.hasAttribute("fd-mobile") && !mobile) {
      gsap.set(block.hasAttribute("fd-self") ? block : block.children, { opacity: 1 });
      return;
    }
    observe(block);
  });

  return () => {
    observers.forEach((observer) => observer.disconnect());
    tweens.forEach((tween) => tween.kill());
  };
};
