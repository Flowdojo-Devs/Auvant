import Container from "@/components/ui/Container";
import Accordion from "@/components/ui/Accordion";
import Eyebrow from "@/components/ui/Eyebrow";

const ITEMS = [
  ["Who does Auvant work with?", "CFOs and leadership teams at large enterprises, multinationals and listed companies, usually with multi-entity capital structures and active lenders."],
  ["How is Auvant AI different from a chatbot?", "A chatbot answers from general knowledge. Auvant AI answers from your own live capital model, shows the source and refresh time behind every figure, and a senior partner reviews anything that goes to your board."],
  ["How long does an engagement take?", "A briefing is a single 45-minute session. A retainer usually has a first live position within a few weeks and then runs quarter by quarter alongside your board calendar."],
  ["Which finance systems do you connect to?", "Your ERP, treasury system, banks, data warehouse and planning spreadsheets. Every connection is read-only, so your systems stay the source of record."],
  ["How do you keep board data confidential?", "Access is permissioned by entity, mandate and role, every document view is logged, and your data is never used to train shared models."],
].map(([question, answer]) => ({ question, answer }));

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
