"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const FluidBackground = dynamic(() => import("./FluidBackground"), { ssr: false });

const supported = () =>
  !window.matchMedia("(pointer: coarse)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  Boolean(document.createElement("canvas").getContext("webgl2"));

/** The fluid background for the whole site, mounted once in SiteShell. Three.js only loads where it can run. */
export default function FluidLoader() {
  const [run, setRun] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("fluid-page");
    const frame = requestAnimationFrame(() => setRun(supported()));
    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("fluid-page");
    };
  }, []);

  return run ? <FluidBackground /> : null;
}
