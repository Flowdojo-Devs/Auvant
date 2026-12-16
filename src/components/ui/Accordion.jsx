"use client";

import Image from "next/image";
import { useId, useState } from "react";
import s from "./Accordion.module.css";


/**
 * <Accordion items={[{ question, answer }]} />
 * The first item starts open; only one is open at a time, and it can be closed.
 */
export default function Accordion({ items = [], defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <ul className="flex flex-col gap-4">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.question} className={`${s.item} ${isOpen ? s.open : ""}`}>
            <h3>
              <button
                type="button"
                id={`${id}-question-${i}`}
                className={s.question}
                aria-expanded={isOpen}
                aria-controls={`${id}-answer-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {item.question}
                <span className={s.icon}>
                  <Image width={16} height={16} src={`/images/faq/${isOpen ? "minus" : "plus"}.svg`} alt="" />
                </span>
              </button>
            </h3>
            <div id={`${id}-answer-${i}`} role="region" aria-labelledby={`${id}-question-${i}`} className={s.panel} inert={!isOpen}>
              <div className="overflow-hidden">
                <p className={s.answer}>{item.answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
