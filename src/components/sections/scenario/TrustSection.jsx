import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Image from "next/image";
import s from "./scenario.module.css";

const ITEMS = [
  { icon: "/images/about/check-circle.svg", title: "Approval before it goes forward", text: "Your team reviews every recommendation before it reaches the board." },
  { icon: "/images/about/check-square.svg", title: "A partner alongside you", text: "Work with senior advisers who help refine each scenario and read what comes next." },
  { icon: "/images/about/database.svg", title: "Your context, built in", text: "Give the model the guidance it needs to reflect your policies and covenants." },
  { icon: "/images/about/lock.svg", title: "Security documentation", text: "Review our security information and request the details your team needs." },
];

/** Control and trust: heading, text and button on the left, a two by two grid of outlined icons on the right. */
export default function TrustSection({
  first = "Move forward.",
  second = "Keep your standards.",
  text = "Bring your policies, stakeholder and security requirements into the work from the start.",
  items = ITEMS,
}) {
  return (
    <section className="py-14 md:py-20 large:py-24">
      <Container className="grid gap-12 large:grid-cols-2 large:gap-20">
        <div className="flex flex-col items-start gap-6" fd-parent="">
          <Eyebrow className={`${s.mono} text-muted`}>Control and trust</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[30rem]">{first}<br /><span className={s.accent}>{second}</span></h2>
          <p className="max-w-[24rem] text-large text-muted">{text}</p>
          <Button text="Contact Us" link="/contact" />
        </div>
        <ul className="grid gap-x-8 gap-y-12 small:grid-cols-2" fd-parent="">
          {items.map((item) => (
            <li key={item.title} className="flex flex-col gap-4">
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-neutral-40"><Image width={32} height={32} src={item.icon} alt="" className="h-8 w-8 opacity-60" /></span>
              <h3 className="heading-h5">{item.title}</h3>
              <p className="max-w-[17rem] text-body text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
