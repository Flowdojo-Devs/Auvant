"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { DashboardApp } from "../home/HeroDashboard";
import s from "./Closing.module.css";


const LINES = ["left-2 top-7 large:left-[3.4%]", "left-[32.5%] bottom-4", "left-[49.8%] top-8 hidden large:block"];

/** Closing call to action for any page: <ClosingSection heading text button /> */
export default function ClosingSection({
  heading = "Your next capital call, made with confidence.",
  text = "Book a 45-minute briefing with a senior partner and leave with a clear view of your next move.",
  button = { text: "Book a Consultation", link: "/contact" },
}) {
  const art = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    observer.observe(art.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="px-2 py-10 md:px-3 large:px-20">
      <Container padded={false} className={s.wrap}>
        <div className={s.card}>
          {LINES.map((position, i) => (
            <span key={position} className={`${s.drop} ${position}`} style={{ animationDelay: `${i * -2.3}s` }} aria-hidden="true">
              <Image width={8} height={158} src="/images/hero/falling-line.svg" alt="" />
            </span>
          ))}

          <div className={s.copy} fd-parent="">
            <h2 fd-animate="heading-reveal" className="heading-h2 text-gradient-light max-w-[34.25rem]">{heading}</h2>
            <p className="max-w-[28.5rem] text-large text-white/80">{text}</p>
            <div className="mt-4">
              <Button {...button} variant="secondary" caret />
            </div>
          </div>

          <div ref={art} data-late className={`${s.art} ${seen ? "" : s.waiting}`} role="img" aria-label="Auvant client portfolio dashboard">
            <div className={s.tilt} aria-hidden="true">
              <div className={s.frame}>
                <DashboardApp />
              </div>
            </div>
            <div className={s.fade} aria-hidden="true" />
            <div className={s.brief} aria-hidden="true">
              <p className={s.briefLabel}>
                Decision Brief
                <Image width={13} height={13} src="/images/cta/file.svg" alt="" />
              </p>
              <p className={s.briefTitle}>Capital Allocation Review</p>
              <span className={s.ready}>
                <Image width={13} height={13} src="/images/cta/check.svg" alt="" />
                Ready for The Board
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
