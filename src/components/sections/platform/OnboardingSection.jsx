import Image from "next/image";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { ConnectVisual, DecideVisual, ModelVisual, StressVisual } from "./OnboardingVisuals";
import s from "./Onboarding.module.css";

const STEPS = [
  { id: "connect", tag: "Connect", tone: "bg-health-bg text-green", title: "Connect your systems.", text: "Read-only links to your ERP, treasury and bank feeds. Nothing to export, nothing to email." },
  { id: "model", tag: "Model", tone: "bg-[#8a4dff1a] text-[#8a4dff]", title: "Rebuild the model, line by line.", text: "We rebuild your capital structure as one live model and reconcile it line by line with your finance team." },
  { id: "test", tag: "Test", tone: "bg-[#3d6ff41a] text-[#3d6ff4]", title: "Stress-test every case.", text: "Run scenarios on your real numbers. Auvant Intelligence stress-tests each one before you rely on it." },
  { id: "decide", tag: "Decide", tone: "bg-[#f973161a] text-orange", title: "Take a signed decision to the board.", text: "A partner-signed recommendation goes to your board, then gets tracked against plan as new data arrives." },
];

// how each card looks; the order matches STEPS
const LOOKS = [
  { visual: <ConnectVisual />, card: "bg-background-secondary", stage: "bg-white" },
  { visual: <ModelVisual />, card: "bg-white", stage: "bg-green-dark p-4" },
  { visual: <StressVisual />, card: "bg-white", stage: "bg-green-dark p-4" },
  { visual: <DecideVisual />, card: "bg-background-secondary", stage: "bg-white p-4" },
];

export default function OnboardingSection({
  eyebrow = "Onboarding",
  heading = "From first login to board day",
  text = "No six-month implementation. Most clients are working in their live model within the first week.",
  steps = STEPS,
}) {
  return (
    <section className="py-12 md:py-16 large:py-20">
      <Container className="flex flex-col gap-10 large:gap-16">
        <div className="flex flex-col items-center gap-4 text-center" fd-parent="">
          <div className="flex flex-col items-center gap-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2">{heading}</h2>
          </div>
          <p className="max-w-[28.5rem] text-large text-muted">{text}</p>
        </div>

        {/* 481 + 787 on the design, swapped on the second row */}
        <ol className="grid grid-cols-[minmax(0,1fr)] gap-3 large:grid-cols-[481fr_294fr_481fr]" fd-parent="">
          {steps.map((step, i) => {
            const look = LOOKS[i % LOOKS.length];
            const wide = i % 4 === 1 || i % 4 === 2;
            return (
              <li key={step.id} data-replay={step.id === "model" ? "" : undefined} className={`${s.card} flex flex-col gap-4 rounded-lg border border-border p-4 ${look.card} ${wide ? "large:col-span-2" : ""}`}>
                <div className={`${s.head} flex items-start justify-between gap-3`}>
                  <div className="flex flex-col gap-2">
                    <h3 className="flex items-center gap-2 font-sans text-[1.125rem] leading-[1.111] font-medium text-primary capitalize">
                      <Image src={`/images/platform/${step.id}.svg`} alt="" width={20} height={20} className="w-5 flex-none" />
                      {step.title}
                    </h3>
                    <p className="max-w-[24rem] text-body text-muted">{step.text}</p>
                  </div>
                  <span className={`flex-none rounded-md px-1.5 py-0.5 text-[0.75rem] leading-[1.333] ${step.tone}`}>{step.tag}</span>
                </div>
                <div className={`relative flex min-h-[18.75rem] flex-1 items-center justify-center overflow-hidden rounded-md ${look.stage}`}>{look.visual}</div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
