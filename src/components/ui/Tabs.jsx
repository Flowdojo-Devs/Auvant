"use client";

import { useRef, useState } from "react";
import useInView from "../sections/home/useInView";
import useMediaQuery from "../sections/home/useMediaQuery";

// Matches --breakpoint-medium: from here up the visual sits beside the tabs.
const DESKTOP = "(min-width: 62rem)";

function Stage({ children, className }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden rounded-lg bg-green-dark ${className}`}>
      <div data-tab-dots="" aria-hidden="true" />
      {children}
    </div>
  );
}

/**
 * <Tabs tabs={[{ title, description, visual }]} renderVisual={(visual) => <X {...visual} />} />
 * One tab open at a time, the next one every 8s while on screen. `intro` sits
 * above the tabs in their column; `stageClassName` sets the panel's height.
 */
export default function Tabs({ tabs, renderVisual, intro, stageClassName = "min-h-[30rem]" }) {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref);
  // The visual mounts once the tabs have been seen, so its entrance is not missed.
  const [seen, setSeen] = useState(false);
  if (inView && !seen) setSeen(true);
  // One visual only: inside the open tab on tablet and mobile, on the right on desktop.
  const desktop = useMediaQuery(DESKTOP);
  const visual = seen ? renderVisual(tabs[active].visual) : null;

  return (
    <div ref={ref} className="grid grid-cols-[minmax(0,1fr)] gap-10 medium:grid-cols-2">
      <div className="flex min-w-0 flex-col justify-center gap-10" fd-parent="">
        {intro}
        <ul className="flex flex-col gap-3">
          {tabs.map((tab, index) => {
            const open = index === active;
            return (
              <li key={tab.title} data-tab="" data-open={open ? "" : undefined}>
                <button type="button" aria-expanded={open} onClick={() => setActive(index)} className="flex w-full cursor-pointer gap-2 text-left text-[1.125rem] leading-[1.111] capitalize">
                  <span className="font-heading text-green">{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-medium">{tab.title}</span>
                </button>
                <div data-tab-body="">
                  <div>
                    <p className="max-w-[26rem] pt-2 text-body text-muted">{tab.description}</p>
                    {open && !desktop ? (
                      <Stage key={index} className="mt-4 min-h-[27rem] p-4 md:p-8">{visual}</Stage>
                    ) : null}
                  </div>
                </div>
                {open ? (
                  <span
                    key="progress"
                    data-tab-progress=""
                    style={{ animationPlayState: inView ? "running" : "paused" }}
                    onAnimationEnd={() => setActive((index + 1) % tabs.length)}
                  />
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      {/* always in the page, so the entrance sequence can find it before the visual is placed */}
      <div className={desktop ? "grid min-w-0" : "hidden"} fd-parent="" fd-self="">
        {desktop ? <Stage key={active} className={`${stageClassName} min-w-0 p-4 large:p-10`}>{visual}</Stage> : null}
      </div>
    </div>
  );
}
