"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { initDataAnimations } from "@/animations/dataAnimations";
import { initAnimations } from "@/animations/initAnimations";
import { initPauseOffscreen } from "@/animations/pauseOffscreen";

export default function Animations({ children }) {
  const rootRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!rootRef.current) return;

    const root = rootRef.current;
    let cleanups = [];
    const start = () => {
      cleanups = [initAnimations(root), initDataAnimations(root), initPauseOffscreen(root)];
    };

    // behind the page-transition panel: wait for the reveal, so the entrances are seen
    const phase = document.querySelector(".page-blinds")?.dataset.phase;
    if (phase === "cover" || phase === "covered") window.addEventListener("page-reveal", start, { once: true });
    else start();

    return () => {
      window.removeEventListener("page-reveal", start);
      cleanups.forEach((cleanup) => cleanup?.());
    };
  }, [pathname]);

  return <div ref={rootRef}>{children}</div>;
}
