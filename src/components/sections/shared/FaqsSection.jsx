import Container from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import Eyebrow from "@/components/ui/Eyebrow";

// The design only has one answer; every question uses it until the others are written.
const ANSWER =
  "CFOs and leadership teams at large enterprises, multinationals and listed companies, usually with multi-entity capital structures and active lenders.";

const ITEMS = [
  "Who does Auvant work with?",
  "How is Auvant Intelligence different from a chatbot?",
  "How long does an engagement take?",
  "Which finance systems do you connect to?",
  "How do you keep board data confidential?",
].map((question) => ({ question, answer: ANSWER }));

/** FAQ section for any page: <FaqsSection heading text items={[{ question, answer }]} /> */
export default function FaqsSection({
  eyebrow = "FAQs",
  heading = "Straight answers to common questions",
  text = "What finance leaders ask before their first briefing, from who we work with to how we keep board data confidential.",
  items = ITEMS,
}) {
  return (
    <section className="py-14 md:py-20">
      <Container className="grid gap-10 large:grid-cols-[minmax(0,30.125rem)_minmax(0,1fr)] large:items-start large:gap-20">
        <div className="flex flex-col items-start gap-4" fd-parent="">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2">{heading}</h2>
          </div>
          <p className="max-w-[30.125rem] text-body text-muted">{text}</p>
        </div>
        <div fd-parent="" fd-self="">
          <Accordion items={items} />
        </div>
      </Container>
    </section>
  );
}
