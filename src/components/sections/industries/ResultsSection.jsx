import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import s from "./Results.module.css";

const FEATURED = {
  sector: "Industrials",
  client: "Meridian Holdings · London",
  value: "-1.2x",
  label: "Leverage reduced in 18 months",
  note: "A carve-out, a refinancing and a buyback, run as one plan.",
  image: "/images/industries/result-plant.webp",
  photo: "/images/industries/result-cfo.webp",
  quote: "We went into the board meeting with one model, three options and a partner who had already stress-tested all of them.",
  role: "Group CFO",
  company: "Meridian Holdings, London",
  link: "/case-studies/meridian-holdings",
};

const OTHERS = [
  { sector: "Energy", value: "$310M", label: "Liquidity unlocked", note: "Refinancing tied to commissioning milestones.", link: "/case-studies/energy" },
  { sector: "Healthcare", value: "+1.8 pts", label: "ROIC uplift", note: "The pipeline funded programme by programme.", link: "/case-studies/healthcare" },
  { sector: "Consumer", value: "$140M", label: "Working capital freed", note: "Cash forecast week by week through the peak.", link: "/case-studies/consumer" },
];

export default function ResultsSection({
  eyebrow = "Client Results",
  heading = "Every mandate is\njudged on one number.",
  featured = FEATURED,
  others = OTHERS,
}) {
  const c = featured;

  return (
    <section className="py-12 md:py-16 large:py-20">
      <Container className="flex flex-col gap-10 large:gap-16">
        <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2 md:whitespace-pre-line">{heading}</h2>
        </div>

        <div className="grid gap-3 large:grid-cols-[889fr_379fr]" fd-parent="">
          <div className={s.panel}>
        <div className="flex h-full flex-col justify-between gap-8">
          <div className="flex flex-col gap-6 medium:flex-row medium:items-start medium:justify-between">
            <div className="flex max-w-[23.75rem] flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-white/50 bg-white/10 px-2.5 py-1 text-xs leading-[1.167] text-white">{c.sector}</span>
                <span className="text-[0.9375rem] leading-[1.333] text-[#c2c2c2]">{c.client}</span>
              </div>
              <p className="text-5xl font-medium leading-[1.094] text-white medium:text-[4rem]">
                <span data-count>{c.value}</span>
              </p>
              <div className="flex flex-col gap-2">
                <p className="text-base font-medium capitalize leading-tight text-white">{c.label}</p>
                <p className="text-sm leading-[1.143] text-[#c2c2c2]">{c.note}</p>
              </div>
            </div>
            <div className="relative aspect-[380/220] w-full flex-none overflow-hidden rounded-lg medium:max-w-[23.75rem]">
              <Image src={c.image} alt="" fill sizes="(min-width: 48rem) 24rem, 100vw" className="object-cover" />
            </div>
          </div>

          <div className="flex flex-col gap-6 border-t border-white/20 pt-8">
            <blockquote className="max-w-[38rem] text-xl font-medium capitalize leading-[1.5] text-white md:text-2xl">
              “{c.quote}”
            </blockquote>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Image src={c.photo} alt="" width={32} height={32} className="size-8 rounded-md" />
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium leading-none tracking-[-0.02em] text-white">{c.role}</p>
                  <p className="text-xs leading-[1.1] text-[#c2c2c2]">{c.company}</p>
                </div>
              </div>
              <Button text="Read Case Study" link={c.link} variant="secondary" size="sm" caret />
            </div>
          </div>
        </div>
          </div>

          <ul className="grid gap-3 md:grid-cols-3 large:grid-cols-1">
            {others.map((item) => (
              <li key={item.sector}>
                <Link href={item.link} className={s.card}>
                  <span className={s.tag}>{item.sector}</span>
                  <span className="block text-5xl font-medium leading-[1.083] text-primary">
                    <span data-count>{item.value}</span>
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-base font-medium capitalize leading-tight text-primary">{item.label}</span>
                    <span className="text-sm leading-[1.286] text-muted">{item.note}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
