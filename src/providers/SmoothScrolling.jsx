"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export default function SmoothScrolling({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothTouch: false,
      normalizeWheel: true,
      wheelMultiplier: 1,
      infinite: false,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    let locked = false; // held by the page transition
    const startLenis = () => {
      if (locked) return;
      document.body.classList.remove("scroll-locked");
      lenis.start();
    };

    if (document.readyState === "complete") {
      startLenis();
    } else {
      window.addEventListener("load", startLenis);
    }

    window.lenisCustomStart = startLenis;

    window.lenisCustomStop = function () {
      document.body.classList.add("scroll-locked");
      lenis.stop();
    };

    // while locked, nothing else (such as the mobile menu) can restart scrolling
    window.lenisLock = (lock) => {
      locked = lock;
      if (lock) window.lenisCustomStop();
      else startLenis();
    };
    window.lenisTop = () => lenis.scrollTo(0, { immediate: true, force: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", startLenis);
      lenis.destroy();
    };
  }, []);

  return children;
}