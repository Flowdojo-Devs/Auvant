import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

export default function InsightsHeroSection({
  eyebrow = "Auvant Insights",
  heading = "Research for the people who sign off.",
  text = "Partner-written analysis on capital structure, M&A, restructuring and AI in finance, with the numbers behind every call. Short enough to read before the board meeting.",
  primaryButton = { text: "Browse Reading Paths", link: "#reading-paths" },
  secondaryButton = { text: "Explore The Platform", link: "/platform" },
  image = { src: "/images/insights/hero.webp", alt: "A team meeting around a long boardroom table", label: "Partner-written, evidence-first" },
}) {
  return (
    <section className="py-10">
      <Container className="grid items-center gap-10 large:grid-cols-2">
        <div className="flex flex-col items-start gap-4" fd-parent="">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 fd-animate="heading-reveal" className="heading-h1">{heading}</h1>
          </div>
          <div className="flex flex-col items-start gap-10">
            <p className="max-w-[31.5rem] text-large text-muted">{text}</p>
            <div className="flex flex-wrap gap-3">
              <Button {...primaryButton} caret />
              <Button {...secondaryButton} variant="secondary" />
            </div>
          </div>
        </div>

        <div className="relative aspect-[620/400] overflow-hidden rounded-lg border border-border" fd-parent="" fd-self="">
          <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 62rem) 39rem, 100vw" className="object-cover" />
          {image.label && (
            <p className="absolute left-3.5 top-3.5 rounded-md border border-border bg-white px-2.5 py-2 text-xs leading-[1.167] text-primary">
              {image.label}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
