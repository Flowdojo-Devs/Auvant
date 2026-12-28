import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import ModelDashboard from "./ModelDashboard";
import s from "./PlatformHero.module.css";

export default function PlatformHeroSection({
  eyebrow = "The Auvant Platform",
  heading = "One live model.\nEvery decision.",
  text = "Auvant turns your finance data into one live capital model. Every scenario, board pack and AI answer reads from it, and a partner signs off before anything reaches your board.",
  primaryButton = { text: "Book a Demo", link: "/contact" },
  secondaryButton = { text: "Meet Auvant AI", link: "/products/auvant-ai" },
}) {
  return (
    <section className="py-10">
      <Container className="grid items-center gap-10 large:grid-cols-2">
        <div className="flex flex-col items-start gap-4" fd-parent="">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 fd-animate="heading-reveal" className="heading-h1 whitespace-pre-line">{heading}</h1>
          </div>
          <div className="flex flex-col items-start gap-10">
            <p className="max-w-[30rem] text-large text-muted">{text}</p>
            <div className="flex flex-wrap gap-3">
              <Button {...primaryButton} caret />
              <Button {...secondaryButton} variant="secondary" />
            </div>
          </div>
        </div>

        <div fd-parent="" fd-self="" className={s.panel} role="img" aria-label="Auvant live capital model dashboard">
          <div className={s.stage} aria-hidden="true">
            <Image src="/images/platform/hero-glow.svg" alt="" fill loading="eager" />
            <span className={s.drop}>
              <Image src="/images/about/falling-line-white.svg" alt="" width={8} height={158} />
            </span>
            <div className={s.window}>
              <ModelDashboard />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
