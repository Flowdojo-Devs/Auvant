"use client";

import { ViewTransition } from "react";

/**
 * The default cross-fade between pages. Give it key={pathname}: the old page
 * then exits and the new one enters.
 */
export default function PageTransition({ children }) {
  return (
    <ViewTransition enter="auto" exit="auto" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
