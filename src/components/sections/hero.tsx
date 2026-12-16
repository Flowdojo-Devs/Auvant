import Image from "next/image";
import { HeroSection } from "./types";

const DEFAULT_TECH_STACK = ["Next.js", "React", "Sanity", "Tailwind CSS", "GSAP"];

type HeroProps = {
  section: HeroSection;
};

export default function Hero({ section }: HeroProps) {
  const { title = "New Flowdojo Clonable", subtitle, techStack } = section;
  const stack = techStack?.length ? techStack : DEFAULT_TECH_STACK;
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #050505 28%, #1a0f57 45%, #4b2fd6 58%, #8f7ae8 72%, #ffffff 100%)",
      }}
    >
      <div className="relative z-10 flex flex-col items-center gap-6">
        <Image
          src="/images/flowdojo-logo.png"
          alt="Flowdojo"
          width={162}
          height={29}
          priority
          fd-animate="fade-up"
          className="h-8 w-auto md:h-9"
        />

        <h1 fd-animate="fade-up" className="heading-h2 max-w-3xl text-white">
          {title}
        </h1>

        {subtitle && (
          <p
            fd-animate="fade-up"
            className="text-sm font-bold tracking-wide text-white/90"
          >
            {subtitle}
          </p>
        )}

        <ul
          aria-label="Tech stack"
          fd-animate="child-fade-up"
          className="mt-2 flex max-w-xl flex-wrap items-center justify-center gap-2"
        >
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
