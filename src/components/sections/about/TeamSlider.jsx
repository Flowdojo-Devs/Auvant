"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import useInView from "../home/useInView";
import s from "./AboutHero.module.css";

// The photo in the middle is the widest and tallest; size steps down with distance.
const shape = (swiper) => {
  swiper.slides.forEach((slide, index) => {
    const offset = index - swiper.activeIndex;
    slide.style.setProperty("--near", offset === 0 ? 1 : 0);
    slide.style.setProperty("--far", Math.abs(offset) > 1 ? 1 : 0);
    slide.style.setProperty("--side", Math.sign(offset));
  });
};

export default function TeamSlider({ photos }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [swiper, setSwiper] = useState(null);
  // looping needs more slides than fit on screen
  const slides = [...photos, ...photos];

  useEffect(() => {
    if (!swiper?.autoplay) return;
    if (inView && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) swiper.autoplay.start();
    else swiper.autoplay.stop();
  }, [swiper, inView]);

  return (
    <div ref={ref}>
      <Swiper
        modules={[Autoplay]}
        slidesPerView="auto"
        centeredSlides
        loop
        initialSlide={2}
        spaceBetween={24}
        speed={900}
        autoplay={{ delay: 2200, disableOnInteraction: false }}
        allowTouchMove={false}
        onSwiper={setSwiper}
        onAfterInit={shape}
        onSlideChange={shape}
        onResize={shape}
        className={s.slider}
      >
        {slides.map((photo, i) => (
          <SwiperSlide key={i} className={s.slide}>
            <div className={s.photo}>
              <Image src={photo.src} alt={i < photos.length ? photo.alt : ""} fill sizes="(min-width: 62rem) 19rem, 60vw" loading="eager" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
