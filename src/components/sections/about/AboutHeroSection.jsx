import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import TeamSlider from "./TeamSlider";
import s from "./AboutHero.module.css";

const PHOTOS = [
  { src: "/images/about/team-1.webp", alt: "A partner presenting to a room" },
  { src: "/images/about/team-2.webp", alt: "Two advisors in discussion at a table" },
  { src: "/images/about/team-3.webp", alt: "A partner writing notes at a desk" },
  { src: "/images/about/team-4.webp", alt: "Two people shaking hands" },
  { src: "/images/about/team-5.webp", alt: "A team meeting around a round table" },
];

// falling lines: outer pair from the 62rem layout up, inner pair only on wide screens
const LINES = ["left-[7.6%] top-10", "left-[91.8%] top-10", "left-[18.6%] top-[11.875rem] hidden large:block", "left-[80.8%] top-[11.875rem] hidden large:block"];

export default function AboutHeroSection({
  eyebrow = "About Us",
  heading = "Built by CFOs who wanted better advice.",
  text = "We spent our careers on your side of the boardroom table. Auvant pairs senior finance counsel with a live view of capital, risk and structure, so leaders decide on evidence, not instinct.",
  primaryButton = { text: "Meet The Partners", link: "#partners" },
  secondaryButton = { text: "Explore The Platform", link: "/platform" },
  photos = PHOTOS,
}) {
  return (
    <section className="relative flex flex-col gap-10 overflow-hidden py-10 large:gap-16 large:pt-20">
      {LINES.map((position, i) => (
        <span key={position} className={`${s.drop} ${position} max-medium:hidden`} style={{ animationDelay: `${i * -1.7}s` }} aria-hidden="true">
          <Image src="/images/about/falling-line.svg" alt="" width={8} height={158} />
        </span>
      ))}

      <Container className="relative flex flex-col items-center gap-4 text-center" fd-parent="">
        <div className="flex flex-col items-center gap-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 fd-animate="heading-reveal" className="heading-h1 max-w-[45.7rem]">{heading}</h1>
        </div>
        <div className="flex flex-col items-center gap-10">
          <p className="max-w-[35.75rem] text-large text-muted">{text}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button {...primaryButton} caret />
            <Button {...secondaryButton} variant="secondary" />
          </div>
        </div>
      </Container>

      <div fd-parent="" fd-self="">
        <Container>
          <TeamSlider photos={photos} />
        </Container>
      </div>
    </section>
  );
}
