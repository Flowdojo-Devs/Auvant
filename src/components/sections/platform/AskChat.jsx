"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import useInView from "../home/useInView";
import useMediaQuery from "../home/useMediaQuery";
import s from "./AskAuvant.module.css";

/*
  The conversation plays like a messaging app, then starts again:
  0 empty, 1 typing the question, 2 sent, 3 Auvant is typing,
  4 answer with its sources, 5 partner review.
*/
const HOLD = [800, 500, 700, 1600, 1800, 4500];
const TYPING = 1;
const DONE = 5;
const KEY = 32; // ms per typed letter

// Words arrive one after another. *Marked* words are set in medium.
function Answer({ text }) {
  let n = 0;
  return text.split("*").map((part, i) =>
    part.split(/(\s+)/).map((word, j) =>
      word.trim() ? (
        <span key={`${i}-${j}`} className={`${s.word} ${i % 2 ? "font-medium" : ""}`} style={{ "--n": n++ }}>
          {word}
        </span>
      ) : (
        word
      ),
    ),
  );
}

export default function AskChat({ question, answer, sources, reviewer }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState(0);
  const shown = still ? DONE : phase;

  useEffect(() => {
    if (!inView || still) return;
    const typing = phase === TYPING && typed < question.length;
    const timer = setTimeout(
      () => {
        if (typing) return setTyped(typed + 1);
        if (phase === DONE) setTyped(0);
        setPhase(phase === DONE ? 0 : phase + 1);
      },
      typing ? KEY : HOLD[phase],
    );
    return () => clearTimeout(timer);
  }, [inView, still, phase, typed, question.length]);

  const show = (from) => (shown >= from ? "" : undefined);

  return (
    <div ref={ref} className={s.card} role="img" aria-label={`${question} ${answer.replaceAll("*", "")}`}>
      <div aria-hidden="true">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="text-[0.875rem] leading-[1.143] font-medium tracking-[-0.02em] text-black">Auvant AI</p>
          <span className="rounded-md bg-[#eaf7ff] px-1.5 py-0.5 text-[0.75rem] leading-[1.333] text-[#243641]">Live Chat</span>
        </div>

        <div className="relative flex flex-col gap-10 p-4">
          <div className={s.dots} />
          {/* every message keeps its place from the start, so the card never changes height */}
          <div className="relative flex flex-col items-start gap-2 text-[0.75rem] leading-[1.167] text-primary">
            <p data-shown={show(2)} className={`${s.message} max-w-[13.9375rem] self-end rounded-lg bg-yellow p-2`}>
              {question}
            </p>

            <div className="relative mt-2 w-full">
              {shown === 3 ? (
                <span className={s.typing}>
                  <i />
                  <i />
                  <i />
                </span>
              ) : null}
              <div data-shown={show(4)} className={`${s.message} flex flex-col gap-3 rounded-lg bg-background-secondary p-2`}>
                <p>
                  <Answer text={answer} />
                </p>
                <p className="flex flex-wrap gap-1.5 text-[0.625rem] leading-[1.2]">
                  {sources.map((source, i) => (
                    <span key={source} className={`${s.chip} rounded-md bg-white px-1.5 py-0.5`} style={{ "--n": i }}>
                      {source}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <div data-shown={show(DONE)} className={`${s.message} flex items-center gap-2 rounded-lg border border-border bg-white py-2 pr-3 pl-2`}>
              <Image src={reviewer.photo} alt="" width={64} height={64} className="w-8 flex-none rounded-md border border-border" />
              <div className="flex flex-col gap-1">
                <p className="text-[0.875rem] leading-none font-medium tracking-[-0.02em] text-black">{reviewer.title}</p>
                <p className="leading-[1.1] text-muted">{reviewer.note}</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center gap-2 rounded-md border border-border bg-background-secondary py-2 pr-2 pl-4 text-large">
            {shown === TYPING ? (
              // the newest letters stay in view, as in a real input
              <p className="flex min-w-0 flex-1 justify-end overflow-hidden whitespace-pre text-primary">
                <span className="mr-auto">
                  {question.slice(0, typed)}
                  <span className={s.caret} />
                </span>
              </p>
            ) : (
              <p className="flex-1 text-[#878787]">Ask Questions...</p>
            )}
            <span data-pressed={shown === 2 ? "" : undefined} className={s.send}>
              <Image src="/images/platform/send.svg" alt="" width={16} height={16} className="w-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
