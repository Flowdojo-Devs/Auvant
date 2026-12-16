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

    const cleanup = initAnimations(rootRef.current);
    const cleanupData = initDataAnimations(rootRef.current);
    const cleanupPause = initPauseOffscreen(rootRef.current);

    return () => {
      cleanup?.();
      cleanupData();
      cleanupPause();
    };
  }, [pathname]);

  return <div ref={rootRef}>{children}</div>;
}
