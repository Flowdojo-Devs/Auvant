"use client";

import { useEffect, useRef } from "react";
import useInView from "../sections/home/useInView";
import s from "./StackCards.module.css";

// how much a card shrinks for each card that lands on top of it
const SHRINK = 0.05;

/**
 * <StackCards>{cards}</StackCards>
 * Each card sticks below the header, a little lower than the one before, and
 * scales down as the next one covers it.
 */
export default function StackCards({ children }) {
  const list = useRef(null);
  const inView = useInView(list);
  const cards = [children].flat();

  useEffect(() => {
    if (!inView) return;
    const items = [...list.current.children];
    let frame = 0;

    const update = () => {
      frame = 0;
      // how far each card has travelled onto the stack, from 0 to 1
      const arrived = items.map((item) => {
        const distance = item.getBoundingClientRect().top - parseFloat(getComputedStyle(item).top);
        return Math.min(1, Math.max(0, 1 - distance / item.offsetHeight));
      });
      items.forEach((item, i) => {
        const covering = arrived.slice(i + 1).reduce((sum, value) => sum + value, 0);
        item.firstElementChild.style.scale = 1 - covering * SHRINK;
      });
    };
    const schedule = () => (frame ||= requestAnimationFrame(update));
    // a card taller than the screen scrolls through fully before it sticks
    const measure = () => {
      items.forEach((item) => item.style.setProperty("--fit", `${window.innerHeight - item.offsetHeight - 8}px`));
      schedule();
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, [inView]);

  return (
    <ul ref={list} className={s.list} style={{ "--count": cards.length }}>
      {cards.map((card, i) => (
        <li key={card.key ?? i} className={s.item} style={{ "--i": i }}>
          <div className={s.card}>{card}</div>
        </li>
      ))}
    </ul>
  );
}
