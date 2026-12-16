import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import FeatureCard from "@/components/ui/FeatureCard";

const CARDS = [
  { icon: "/images/about/check-square.svg", title: "Evidence over opinion", text: "Every recommendation traces back to the figures and models behind it." },
  { icon: "/images/about/database.svg", title: "One version of the numbers", text: "Clients and partners work in the same live model, so nothing is lost in translation." },
  { icon: "/images/about/check-circle.svg", title: "A partner on the hook", text: "A named partner signs off everything that reaches your board." },
  { icon: "/images/about/lock.svg", title: "Confidential by design", text: "Access is permissioned, and your data never trains shared models." },
];

/** Heading with four feature cards. The defaults are the About page's principles. */
export default function FeatureCardsSection({
  eyebrow = "What We Believe",
  heading = "Four principles we bring to every mandate.",
  cards = CARDS,
  headingClassName = "max-w-[43rem]",
  spacing = "large:py-[6.25rem]",
}) {
  return (
    <section className={`py-12 md:py-16 ${spacing}`}>
      <Container className="flex flex-col gap-10 large:gap-16">
        <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 fd-animate="heading-reveal" className={`heading-h2 ${headingClassName}`}>{heading}</h2>
        </div>
        <ul className="grid gap-3 small:grid-cols-2 large:grid-cols-4" fd-parent="">
          {cards.map((card) => (
            <li key={card.title}>
              <FeatureCard {...card} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
