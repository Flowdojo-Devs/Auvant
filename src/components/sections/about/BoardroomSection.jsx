import Image from "next/image";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import StackCards from "@/components/ui/StackCards";
import s from "./Boardroom.module.css";

const CARDS = [
  {
    image: "/images/about/story-1.jpg",
    alt: "A founder of the firm in afternoon light",
    title: "Founded by operators,\nnot consultants.",
    text: "Our founders spent two decades as CFOs and treasurers, watching boards make major calls on numbers nobody could trace. They left to build the advisory firm they had always wanted to hire.",
    points: ["Started by three former CFOs and a strategy partner", "First mandate: refinancing for a listed industrial", "Partner-led on every engagement from day one"],
  },
  {
    image: "/images/about/story-2.jpg",
    alt: "The team working at a long shared desk",
    title: "One live model instead of\nslide decks.",
    text: "We stopped sending decks. Clients and partners moved into one live capital model, so every board conversation starts from the same numbers.",
    points: ["First 20 clients moved into the shared model", "Expanded to 22 markets across four regions", "352+ enterprise and listed clients today"],
  },
  {
    image: "/images/about/story-3.jpg",
    alt: "A presentation in a meeting room",
    title: "AI that answers, a partner\nwho signs.",
    text: "Our AI analyst models scenarios and answers with its sources attached. Nothing it produces reaches a board until a named partner has reviewed it and signed it off.",
    points: ["Every answer linked to its source figures", "Every recommendation signed by a partner", "Board data never trains shared models"],
  },
];

const LINES = ["left-[88%] top-20", "left-[2.5%] top-[59.625rem] hidden large:block", "left-[97%] top-[100.625rem] hidden large:block"];

export default function BoardroomSection({
  eyebrow = "Our Story",
  heading = "From the boardroom, for the boardroom.",
  cards = CARDS,
}) {
  return (
    <section className="bg-background-secondary p-2 md:p-3">
      {/* clip, not hidden: hidden would stop the cards from sticking */}
      <div className="relative overflow-clip rounded-lg bg-green-dark px-3 py-14 md:px-8 md:py-20 large:px-[4.25rem]">
        <Image src="/images/about/light.svg" alt="" width={926} height={1052} className={s.light} />
        {LINES.map((position, i) => (
          <span key={position} className={`${s.drop} ${position}`} style={{ animationDelay: `${i * -2.3}s` }} aria-hidden="true">
            <Image src="/images/about/falling-line-white.svg" alt="" width={8} height={158} />
          </span>
        ))}

        <Container padded={false} className="relative flex flex-col gap-10 large:gap-16">
          <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2 text-gradient-light max-w-[37.5rem]">{heading}</h2>
          </div>

          <div fd-parent="" fd-self="">
          <StackCards>
            {cards.map((card, index) => (
              <article key={card.title} className={`${s.card} ${index % 2 ? s.flip : ""}`}>
                <div className={s.photo}>
                  <Image src={card.image} alt={card.alt} fill sizes="(min-width: 62rem) 40rem, 100vw" />
                </div>
                <div className="flex flex-col justify-between gap-8 p-5 md:p-10">
                  <div className="flex flex-col gap-4">
                    {/* the design's line breaks, from tablets up */}
                    <h3 className="heading-h3 text-white md:whitespace-pre-line">{card.title}</h3>
                    <p className="max-w-[29.375rem] text-body leading-[1.6] text-neutral-40">{card.text}</p>
                  </div>
                  <ul className="flex flex-col gap-3">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-start gap-1.5 text-body leading-[1.6] text-neutral-40">
                        <Image src="/images/about/check.svg" alt="" width={24} height={24} className="w-6 flex-none" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </StackCards>
          </div>
        </Container>
      </div>
    </section>
  );
}
