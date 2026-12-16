import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import FeatureCard from "@/components/ui/FeatureCard";
import CardScale from "./CardScale";
import ScrubText from "./ScrubText";
import s from "./Story.module.css";

const CARDS = [
  { icon: "/images/about/gear.svg", title: "Founded by operators", text: "Former CFOs and a strategy partner set out to make board advice traceable." },
  { icon: "/images/about/chart.svg", title: "One live capital model", text: "Clients and partners stopped trading decks and started working in one model." },
  { icon: "/images/about/sparkle.svg", title: "Auvant Intelligence", text: "An AI analyst that cites its sources, with a partner signing off every answer." },
];

export default function StorySection({
  eyebrow = "Our Story",
  statement = "Boards were approving billion-dollar decisions on numbers nobody could trace. We started Auvant so every recommendation arrives with its evidence attached, and a partner willing to stand behind it.",
  cards = CARDS,
}) {
  return (
    <section className="section-padding">
      <Container className="flex flex-col gap-10 large:gap-16">
        <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
          <Eyebrow>{eyebrow}</Eyebrow>
          <ScrubText text={statement} className="heading-h3 max-w-[58.625rem] normal-case" />
        </div>
        <ul className="grid gap-6 medium:grid-cols-[440fr_440fr_400fr] medium:gap-0" fd-parent="">
          {cards.map((card, index) => (
            <li key={card.title} data-hover-group className={`${s.column} medium:pr-4 medium:last:pr-0`}>
              <div className="flex-1">
                <FeatureCard {...card} />
              </div>
              {/* card widths in the design; the third is narrower */}
              <CardScale width={index === 2 ? 384 : 408} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
