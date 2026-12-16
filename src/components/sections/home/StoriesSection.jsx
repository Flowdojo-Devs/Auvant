"use client";

import Container from "@/components/ui/Container";
import Image from "next/image";
import { useState } from "react";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import s from "./Stories.module.css";


const img = (name) => `/images/stories/${name}`;

// Props mirror the future Sanity fields. Only the first story is from the design.
const STORIES = [
  {
    image: img("client-1.jpg"),
    name: "Group CFO",
    company: "Listed Industrial Group, Europe",
    logo: img("palantir.svg"),
    logoAlt: "Palantir",
    quote: "We walked into the board meeting with one model, three tested scenarios and a clear recommendation. The refinancing was approved in a single session.",
  },
  {
    image: "/images/hero/partner.png",
    name: "Client name",
    company: "Company, region",
    logoAlt: "Client logo",
    quote: "Placeholder for the second client story. Replace it with a real quote the client has approved, about the decision they made and what changed.",
  },
  {
    image: img("client-placeholder.svg"),
    name: "Client name",
    company: "Company, region",
    logoAlt: "Client logo",
    quote: "Placeholder for the third client story. Replace it with a real quote the client has approved, about the result their board signed off.",
  },
];

export default function StoriesSection({
  eyebrow = "Client Stories",
  heading = "Results told by the people who signed off.",
  stories = STORIES,
  button = { text: "Book a Briefing", link: "#" },
}) {
  const [swiper, setSwiper] = useState(null);
  const [active, setActive] = useState(0);
  const offset = (i) => ({ transform: `translateY(${(i - active) * 100}%)` });

  return (
    <section className="p-2 md:p-3">
      <div className="relative overflow-hidden rounded-lg bg-green-dark px-3 py-14 md:px-8 md:py-20 large:px-[4.25rem]">
        <Container padded={false} className="flex flex-col gap-16">
        <Image width={720} height={845} src={img("light.svg")} alt="" className={s.light} />
        {["left-[2.2%] top-20", "right-[8%] top-16", "right-[12%] bottom-6"].map((position, i) => (
          <span key={position} className={`${s.drop} ${position}`} style={{ animationDelay: `${i * -2.3}s` }} aria-hidden="true">
            <Image width={8} height={158} src="/images/hero/falling-line.svg" alt="" />
          </span>
        ))}

        <div className="relative flex flex-col items-center gap-6 text-center" fd-parent="">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2 text-gradient-light max-w-[36.25rem]">{heading}</h2>
        </div>

        <div className="relative flex flex-col items-center gap-6" fd-parent="">
          <div className={s.card}>
            {/* photos stay put; the next one is uncovered by its clip-path */}
            <div className="flex flex-col gap-4">
              <div className={s.photos}>
                {stories.map((story, i) => (
                  <Image width={224} height={224} loading="eager" key={i} src={story.image} alt={i === active ? story.name : ""} className={i <= active ? s.shown : s.covered} />
                ))}
              </div>
              <div className={s.captions}>
                {stories.map((story, i) => (
                  <div key={i} style={offset(i)} aria-hidden={i !== active}>
                    <p className="text-[1.25rem] leading-[1.2]">{story.name}</p>
                    <p className="mt-1 text-body text-white/80">{story.company}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex min-w-0 flex-col items-start justify-between gap-8 large:min-h-[18rem]">
              {/* only the logo and quote slide; the button stays where it is */}
              <div className="relative w-full flex-1">
                {/* invisible copy of every slide: gives the slider the height of the longest one */}
                <div className="invisible grid" inert>
                  {stories.map((story, i) => (
                    <div key={i} className="col-start-1 row-start-1">
                      <Story story={story} />
                    </div>
                  ))}
                </div>
                <Swiper
                  className="!absolute inset-0"
                  modules={[A11y]}
                  direction="vertical"
                  speed={800}
                  touchReleaseOnEdges
                  onSwiper={setSwiper}
                  onSlideChange={(instance) => setActive(instance.activeIndex)}
                >
                  {stories.map((story, i) => (
                    <SwiperSlide key={i}>
                      <Story story={story} />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
              <Button {...button} variant="secondary" caret />
            </div>

            <div className="flex gap-3 large:flex-col large:self-center">
              <button type="button" className={s.arrow} onClick={() => swiper?.slidePrev()} disabled={active === 0} aria-label="Previous story">
                <Image width={16} height={16} src={img("caret-up.svg")} alt="" />
              </button>
              <button type="button" className={s.arrow} onClick={() => swiper?.slideNext()} disabled={active === stories.length - 1} aria-label="Next story">
                <Image width={16} height={16} src={img("caret-up.svg")} alt="" className="rotate-180" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-white">
            <span className="flex" aria-hidden="true">
              {[1, 2, 3].map((n) => (
                <Image width={56} height={56} key={n} src={img(`avatar-${n}.png`)} alt="" className="-ml-2 w-7 first:ml-0" />
              ))}
            </span>
            <p className="text-body font-medium">
              <span data-count>200+</span> <span className="text-yellow">CFOs Advised</span> This Year
            </p>
          </div>
        </div>
        </Container>
      </div>
    </section>
  );
}

function Story({ story }) {
  return (
    <div className="flex flex-col items-start gap-6 text-white large:gap-10">
        {story.logo ? (
          <Image width={120} height={29} src={story.logo} alt={story.logoAlt} className="w-[7.5rem]" />
        ) : (
          <span className="rounded border border-dashed border-white/50 px-3 py-1 text-[0.875rem] leading-[1.357]">{story.logoAlt}</span>
        )}
        <blockquote className="text-quote">“{story.quote}”</blockquote>
    </div>
  );
}
