/**
 * Play-once animations set with an attribute; they start when the element is on screen.
 *
 *   <span data-count>$24.8B</span>   counts from 0 to the number in the text
 *   <span data-grow />               a bar that fills from the left
 *   <div data-replay>                the numbers inside count again on each mouse hover
 *
 * Elements added later (tabs, client navigation) are picked up automatically.
 * A data-count element must hold a single piece of text.
 * Inside a [data-late] block, numbers start as late as the bars, with the block's entrance.
 */
const DURATION = 1800;
const SELECTOR = "[data-count], [data-grow]";

export const initDataAnimations = (container) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const counters = new Map(); // element -> { text, frame }
  const seen = new WeakSet();

  // Writing to the existing text node keeps it the one React knows about.
  const write = (element, text) => {
    if (element.firstChild) element.firstChild.nodeValue = text;
  };

  const prepare = (element) => {
    const match = element.textContent.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const [text, prefix, number, suffix] = match;
    const decimals = number.split(".")[1]?.length ?? 0;
    const format = (value) => `${prefix}${value.toFixed(decimals)}${suffix}`;
    counters.set(element, { text, format, target: Number(number), frame: 0 });
    write(element, format(0));
  };

  const count = (element) => {
    const counter = counters.get(element);
    if (!counter) return;
    cancelAnimationFrame(counter.frame);
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / DURATION, 1);
      write(element, progress < 1 ? counter.format(counter.target * (1 - (1 - progress) ** 3)) : counter.text);
      if (progress < 1) counter.frame = requestAnimationFrame(tick);
    };
    counter.frame = requestAnimationFrame(tick);
  };

  const replay = (event) => {
    const host = event.pointerType === "mouse" && event.target.closest("[data-replay]");
    // ignore moves between elements inside the same block
    if (!host || host.contains(event.relatedTarget)) return;
    host.querySelectorAll("[data-count]").forEach(count);
  };
  container.addEventListener("pointerover", replay);

  const observe = (options) => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observer.unobserve(target); // once only
        if (target.hasAttribute("data-grow")) target.dataset.grow = "done";
        else count(target);
      });
    }, options);
    return observer;
  };
  const numbers = observe();
  // bars (and late numbers) wait until a quarter of the way up the screen, so they are seen
  const bars = observe({ rootMargin: "0px 0px -25% 0px" });

  const register = (element) => {
    if (seen.has(element)) return;
    seen.add(element);
    if (element.hasAttribute("data-grow")) {
      element.dataset.grow = "wait";
      bars.observe(element);
    } else {
      prepare(element);
      (element.closest("[data-late]") ? bars : numbers).observe(element);
    }
  };

  const scan = (node) => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches(SELECTOR)) register(node);
    node.querySelectorAll(SELECTOR).forEach(register);
  };

  const added = new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach(scan)));
  added.observe(container, { childList: true, subtree: true });
  scan(container);

  return () => {
    added.disconnect();
    container.removeEventListener("pointerover", replay);
    numbers.disconnect();
    bars.disconnect();
    counters.forEach(({ text, frame }, element) => {
      cancelAnimationFrame(frame);
      write(element, text);
    });
    container.querySelectorAll("[data-grow]").forEach((element) => (element.dataset.grow = ""));
  };
};
