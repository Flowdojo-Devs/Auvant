import Container from "@/components/ui/Container";
import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import ProcessTabs from "./ProcessTabs";
import s from "./Process.module.css";


const img = (name) => `/images/process/${name}`;

const STEPS = [
  { icon: "one.svg", title: "Frame the decision", text: "Connect your sources, then set the entities, periods and assumptions the decision depends on." },
  { icon: "two.svg", title: "Test every scenario", text: "Model the upside, base and stress cases, and see which options still clear your covenants." },
  { icon: "three.svg", title: "Decide, then track the outcome", text: "Align the board on the trade-offs, record the decision and track results against plan as new data arrives." },
];

const STATS = [
  { value: "352+", label: "Enterprise & listed clients" },
  { value: "$24.8B", label: "Under active advisory" },
  { value: "+2.6 pts", label: "Avg. ROIC uplift in 18 months" },
  { value: "92%", label: "Recommendations approved by boards" },
];

export default function ProcessSection({
  eyebrow = "How It Works",
  heading = "From first question to board approval.",
  steps = STEPS,
  statsTitle = "Results Our Clients Can Measure",
  stats = STATS,
}) {
  return (
    <section className="section-tint p-2 md:p-3">
      <div className="relative overflow-hidden rounded-lg bg-green-dark px-3 py-14 md:px-8 md:py-20 large:px-[4.25rem] large:py-16">
        <Container padded={false} className="flex flex-col gap-16">
        <Image width={926} height={1087} src={img("light.svg")} alt="" className={s.light} />
        {["left-[96.8%] top-20", "left-[2.2%] bottom-44"].map((position, i) => (
          <span key={position} className={`${s.drop} ${position}`} style={{ animationDelay: `${i * -3}s` }} aria-hidden="true">
            <Image width={8} height={158} src="/images/hero/falling-line.svg" alt="" />
          </span>
        ))}

        <div className="relative flex flex-col items-center gap-6 text-center" fd-parent="">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2 text-gradient-light max-w-[36.25rem]">{heading}</h2>
        </div>

        <div className="relative flex flex-col gap-16" fd-parent="">
          <ProcessTabs steps={steps} />

          <div className="-my-[1.0625rem] flex items-center justify-center">
            <span className={s.rule} />
            <p className="rounded-full border border-[#afafaf1f] bg-pill-dark px-3 py-2 text-center text-small text-white">{statsTitle}</p>
            <span className={`${s.rule} -scale-x-100`} />
          </div>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 text-center medium:grid-cols-4">
            {stats.map((stat) => (
              <li key={stat.label} className="flex flex-col gap-3">
                <p className="text-stat text-white capitalize">
                  <span data-count>{stat.value}</span>
                </p>
                <p className="text-body text-neutral-40">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
        </Container>
      </div>
    </section>
  );
}
