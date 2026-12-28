"use client";

import { useState } from "react";
import Image from "next/image";
import ProcessCards from "./ProcessCards";
import { AssumptionsSet, DecisionSet } from "./ProcessSets";
import s from "./Process.module.css";

const img = (name) => `/images/process/${name}`;
const SETS = [ProcessCards, AssumptionsSet, DecisionSet];

// The step under the panel picks the card set above it: hover, focus or tap. The first is active by default.
export default function ProcessTabs({ steps }) {
  const [active, setActive] = useState(0);
  return (
    <div className="overflow-hidden rounded-lg">
      <div className={s.panel}>
        <Image width={1144} height={1} src={img("line-panel.svg")} alt="" className="absolute inset-x-0 top-1/2 w-full" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={s.wave} style={{ animationDelay: `${i * -2}s` }} aria-hidden="true" />
        ))}
        <div className="relative grid w-full justify-items-center">
          {SETS.map((Set, i) => (
            <div key={i} className={s.set} data-active={active === i ? "" : undefined} aria-hidden={active !== i} inert={active !== i}>
              <Set />
            </div>
          ))}
        </div>
      </div>

      <ol className="grid rounded-b-lg border border-t-0 border-[#ededed33] medium:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            tabIndex={0}
            data-active={active === index ? "" : undefined}
            onPointerEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            className={`${s.step} flex cursor-pointer flex-col items-start gap-6 border-[#ededed33] p-6 outline-none large:p-10 ${index ? "border-t medium:border-t-0 medium:border-l" : ""}`}
          >
            <span className={s.icon}>
              <Image src={img(step.icon)} alt="" width="24" height="24" />
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="heading-h5 text-white capitalize">{step.title}</h3>
              <p className="text-body text-neutral-40">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
