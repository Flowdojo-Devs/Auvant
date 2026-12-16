"use client";

import { useEffect, useRef } from "react";
import { startFluid } from "./fluid";

export default function FluidBackground() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => (host.current ? startFluid(host.current) : undefined), []);

  return <div ref={host} className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />;
}
