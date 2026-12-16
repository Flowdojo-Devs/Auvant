import Image from "next/image";
import s from "./LogoMarquee.module.css";

// Props mirror the future Sanity fields.
const LOGOS = [
  { name: "Rippling", src: "/images/logos/rippling.svg" },
  { name: "SpaceX", src: "/images/logos/spacex.svg" },
  { name: "Razorpay", src: "/images/logos/razorpay.svg" },
  { name: "Square", src: "/images/logos/square.svg" },
  { name: "Coinbase", src: "/images/logos/coinbase.svg" },
];

export default function LogoMarquee({ title = "Trusted by CFOs Who Answer to Boards", logos = LOGOS }) {
  // Each half of the track holds the list twice so it is wider than any screen;
  // the two halves are identical, which makes the loop seamless.
  const half = [...logos, ...logos];

  return (
    <section className="flex flex-col gap-4 py-10" fd-parent="">
      <p className="px-5 text-center text-[0.875rem] leading-[1.15] text-muted">{title}</p>
      <div className={s.viewport}>
        <ul className={s.track}>
          {[...half, ...half].map((logo, index) => (
            <li key={index} className={s.item} aria-hidden={index >= logos.length || undefined}>
              <Image width={140} height={32} loading="eager" src={logo.src} alt={logo.name} className={s.logo} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
