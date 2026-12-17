"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

export default function SmoothScrolling({ children }) {
  const lenisRef = useRef(null);
  const pathname = usePathname();

  // A glide still running when the page changes would drag the new page back
  // down. Stopping and restarting drops it, keeping wherever the router put us.
  // A layout effect: after the router has scrolled, before the next frame.
  useLayoutEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis || lenis.isStopped) return;
    lenis.stop();
    lenis.start();
  }, [pathname]);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothTouch: false,
      normalizeWheel: true,
      wheelMultiplier: 1,
      infinite: false,
    });

    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    const startLenis = () => {
      document.documentElement.classList.remove("scroll-locked");
      lenis.start();
    };

    if (document.readyState === "complete") {
      startLenis();
    } else {
      window.addEventListener("load", startLenis);
    }

    window.lenisCustomStart = startLenis;

    window.lenisCustomStop = function () {
      // on <html>: locking <body> would unstick the navbar
      document.documentElement.classList.add("scroll-locked");
      lenis.stop();
    };

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", startLenis);
      lenis.destroy();
    };
  }, []);

  return children;
}