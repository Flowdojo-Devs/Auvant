"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const TARGETS = "h1, h2, h3, h4, h5, h6, p, li, blockquote, figcaption, dd";

/**
 * Backs up `text-wrap: pretty`, which does not catch every case and is missing in some browsers:
 * a non-breaking space joins the last two words, so a line never ends on one word.
 * Only the last text node of an element is touched, and only when it holds both words.
 * Counters and split headings are skipped (their text is rewritten by animations).
 */
export default function NoWidows() {
  const pathname = usePathname();

  useEffect(() => {
    const fix = () => {
      document.querySelectorAll(TARGETS).forEach((element) => {
        if (element.closest("[data-count], [fd-animate=heading-reveal]")) return;
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
        let last = null;
        while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) last = walker.currentNode;
        if (!last) return;
        const fixed = last.nodeValue.replace(/(\S) (\S+\s*)$/, "$1\u00a0$2");
        if (fixed !== last.nodeValue) last.nodeValue = fixed;
      });
    };
    // after the page's own animations have run, and again for content that mounts later (tabs, sliders)
    const timers = [600, 2500, 6000].map((ms) => window.setTimeout(fix, ms));
    return () => timers.forEach(window.clearTimeout);
  }, [pathname]);

  return null;
}
