"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/*
  Horizontal blinds between pages (look and timing: .page-blinds in globals.css).

  Link click: cover -> router.push while covered -> hold -> reveal.
  Back/forward cannot wait for a cover, so they start covered and only reveal.

  The phase lives on the element (data-phase: cover | covered | reveal) rather
  than in React state, so it changes at once and nothing differs on hydration.
  "page-reveal" is fired on window as the reveal starts (providers/Animations).
*/
const TIMEOUT = 8000; // whatever happens, the panel lifts after this long

const seconds = (element, name) => parseFloat(getComputedStyle(element).getPropertyValue(name)) || 0;

/** The URL a click should transition to, or null to leave the click alone. */
const destination = (event) => {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;

  const link = event.target.closest?.("a[href]");
  if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return null;

  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  if (url.pathname === window.location.pathname) return null; // same page, hash or query
  if (url.pathname.startsWith("/studio") || url.pathname.startsWith("/api")) return null;
  return url;
};

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const panelRef = useRef(null);
  const controls = useRef(null);

  useEffect(() => {
    const panel = panelRef.current;
    let shown = window.location.pathname; // the page that is rendered now
    let pending = null; // where to go once covered
    let timeout;
    let hold;
    let frame;
    let end;

    const clear = () => {
      clearTimeout(timeout);
      clearTimeout(hold);
      clearTimeout(end);
      cancelAnimationFrame(frame);
    };

    const setPhase = (phase) => {
      if (phase) panel.dataset.phase = phase;
      else delete panel.dataset.phase;
    };

    const finish = () => {
      clear();
      pending = null;
      setPhase();
      window.lenisLock?.(false);
    };

    const reveal = () => {
      clear();
      setPhase("reveal");
      window.dispatchEvent(new Event("page-reveal"));
      // in case animationend never comes
      end = setTimeout(finish, seconds(panel, "--blinds-reveal") * 1000 + 500);
    };

    const push = () => {
      const url = pending;
      pending = null;
      window.lenisTop?.();
      router.push(url.pathname + url.search + url.hash);
    };

    const covered = () => {
      if (panel.dataset.phase !== "cover") return;
      setPhase("covered");
      if (pending) push();
    };

    const begin = (phase) => {
      clear();
      window.lenisLock?.(true);
      setPhase(phase);
      timeout = setTimeout(() => {
        if (pending) push();
        reveal();
      }, TIMEOUT);
    };

    const onClick = (event) => {
      const url = destination(event);
      if (!url) return;
      event.preventDefault(); // next/link then leaves the navigation to us
      if (panel.dataset.phase) return; // already on the way
      pending = url;
      router.prefetch(url.pathname + url.search);
      begin("cover");
    };

    const onPopState = (event) => {
      pending = null;
      const samePage = window.location.pathname === shown;
      // a swipe the browser has already animated needs no second transition
      if (samePage || event.hasUAVisualTransition) {
        if (panel.dataset.phase) reveal();
        return;
      }
      begin("covered");
    };

    const onAnimationEnd = (event) => {
      if (event.target !== panel) return;
      if (panel.dataset.phase === "cover") covered();
      else if (panel.dataset.phase === "reveal") finish();
    };

    controls.current = {
      // the new route has rendered
      arrived(path) {
        if (path === shown) return;
        shown = path;
        if (!panel.dataset.phase) return;
        pending = null;
        setPhase("covered");
        // two frames so the new page has painted under the panel
        frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => {
            hold = setTimeout(reveal, seconds(panel, "--blinds-hold") * 1000);
          });
        });
      },
    };

    // capture phase: ahead of next/link's own handler and of the router's popstate
    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState, true);
    panel.addEventListener("animationend", onAnimationEnd);

    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState, true);
      panel.removeEventListener("animationend", onAnimationEnd);
      finish();
    };
  }, [router]);

  useEffect(() => {
    controls.current?.arrived(pathname);
  }, [pathname]);

  return <div ref={panelRef} className="page-blinds" aria-hidden="true" />;
}
