import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import s from "./IndustriesHero.module.css";

// centres of the four soft glows along the bottom of the photo, in design pixels
const HAZE = [
  [341.8, 486.9],
  [351.2, 548.2],
  [360.1, 578.9],
  [372.1, 641.5],
];
// falling lines: left, top, delay
const DROPS = [
  [36, 196, "0s"],
  [567, 38, "-2.6s"],
  [36, 431, "-4.4s"],
];

const POINTS = [
  "A named partner on every mandate",
  "Benchmarked against your sector peers",
  "Results tracked long after board day",
];

export default function IndustriesHeroSection({
  eyebrow = "Industries",
  heading = "Capital moves differently in every industry.",
  text = "Each sector runs on its own capital rhythm. Our partners have worked inside yours, so every recommendation fits how your business actually earns, spends and borrows.",
  primaryButton = { text: "Find Your Sector", link: "#sectors" },
  secondaryButton = { text: "Explore The Platform", link: "/platform" },
  points = POINTS,
}) {
  return (
    <section className="py-10">
      <Container className="grid gap-10 large:grid-cols-2">
        <div className="flex flex-col items-start justify-between gap-10 large:py-10" fd-parent="">
          <div className="flex flex-col items-start gap-4">
            <div className="flex flex-col items-start gap-6">
              <Eyebrow>{eyebrow}</Eyebrow>
              {/* 5px wider than its column in the browser; borrow from the gap to keep the design's two lines */}
              <h1 fd-animate="heading-reveal" className="heading-h1 large:-mr-3">{heading}</h1>
            </div>
            <div className="flex flex-col items-start gap-10">
              <p className="max-w-[31.5rem] text-large text-muted">{text}</p>
              <div className="flex flex-wrap gap-3">
                <Button {...primaryButton} caret />
                <Button {...secondaryButton} variant="secondary" />
              </div>
            </div>
          </div>
          <ul className="flex flex-col gap-3">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-1.5 text-[0.9375rem] leading-[1.333] text-muted">
                <Image src="/images/industries/check.svg" alt="" width={24} height={24} className="w-6 flex-none" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className={s.panel} fd-parent="" fd-self="">
          <Image
            src="/images/industries/hero.webp"
            alt="An Auvant truck on a mountain road"
            fill
            priority
            sizes="(min-width: 62rem) 39rem, 100vw"
            className="object-cover"
          />
          {HAZE.map(([x, y], i) => (
            <Image
              key={y}
              src={`/images/industries/haze-${i + 1}.svg`}
              alt=""
              width={866}
              height={334}
              className={s.haze}
              style={{ left: `${((x - 433.2) / 620) * 100}%`, top: `${((y - 167.15) / 564) * 100}%` }}
            />
          ))}
          {DROPS.map(([x, y, delay]) => (
            <span
              key={`${x}-${y}`}
              className={s.drop}
              style={{ left: `${(x / 620) * 100}%`, top: `${(y / 564) * 100}%`, animationDelay: delay }}
              aria-hidden="true"
            >
              <Image src="/images/about/falling-line-white.svg" alt="" width={8} height={158} />
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
