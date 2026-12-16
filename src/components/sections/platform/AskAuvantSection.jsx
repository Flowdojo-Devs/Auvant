import Image from "next/image";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import AskChat from "./AskChat";
import s from "./AskAuvant.module.css";

const CHAT = {
  question: "What happens to covenant headroom if we refinance the 2028 notes this quarter?",
  answer: "Headroom improves from *1.8×* to *2.3×* by Q2 FY27. Interest cost falls about *$4.2M* a year, and the *1.5×* floor is never tested in the stress case.",
  sources: ["Debt schedule · v14", "Lender terms · p.12", "Stress case"],
  reviewer: { photo: "/images/hero/partner.png", title: "Reviewed by Elena Marchetti", note: "Cleared for the board pack" },
};

const POINTS = [
  { title: "Grounded in your model", text: "Answers come only from your live model and the documents behind it." },
  { title: "Every figure sourced", text: "Every number links back to the schedule, version and page it used." },
  { title: "Partner-reviewed", text: "Anything bound for the board is signed off by a partner first." },
];

export default function AskAuvantSection({
  eyebrow = "Auvant Intelligence",
  heading = "Ask your capital a question. Get an answer you can cite.",
  text = "An AI analyst that works inside your live model. Every answer shows the version, document and page it came from, and nothing reaches your board until a partner has reviewed it.",
  points = POINTS,
  chat = CHAT,
}) {
  return (
    <section className="bg-background-secondary p-2 large:p-3">
      <div className="relative overflow-hidden rounded-lg bg-green-dark py-12 md:py-16 large:py-20">
        <Image src="/images/platform/chat-light.svg" alt="" width={926} height={1052} className="pointer-events-none absolute -top-80 right-[-6rem] w-[57.875rem] max-w-none" />
        <span className={`${s.drop} max-medium:hidden`} aria-hidden="true">
          <Image src="/images/about/falling-line-white.svg" alt="" width={8} height={158} />
        </span>

        <Container className="relative grid items-stretch gap-10 large:grid-cols-2">
          <div className="flex flex-col justify-center gap-10 large:order-last large:gap-16 large:py-10" fd-parent="">
            <div className="flex flex-col items-start gap-3">
              <div className="flex flex-col items-start gap-6">
                <Eyebrow tone="light">{eyebrow}</Eyebrow>
                <h2 fd-animate="heading-reveal" className="heading-h2 text-gradient-light">{heading}</h2>
              </div>
              <p className="text-large text-white/80">{text}</p>
            </div>
            <ul className="flex max-w-[31.875rem] flex-col gap-3">
              {points.map((point, i) => (
                <li key={point.title} className="flex flex-col gap-2 border-b border-white/20 p-3">
                  <h3 className="flex gap-1.5 text-[1.125rem] leading-[1.111] capitalize">
                    <span className="font-heading text-yellow">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-medium text-white">{point.title}</span>
                  </h3>
                  <p className="text-body text-white/80">{point.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div fd-parent="" fd-self="" className="relative flex min-h-[30rem] items-center justify-center overflow-hidden rounded-lg p-3 md:p-8 large:min-h-[41.6875rem]">
            <Image src="/images/platform/chat-bg.svg" alt="" fill className="object-fill" />
            <AskChat {...chat} />
          </div>
        </Container>
      </div>
    </section>
  );
}
