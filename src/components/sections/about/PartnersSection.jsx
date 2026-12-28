import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import TeamCard from "@/components/ui/TeamCard";

const PEOPLE = [
  { photo: "/images/about/partner-1.webp", name: "James Okafor", role: "Managing Partner" },
  { photo: "/images/about/partner-2.webp", name: "Elena Marchetti", role: "Partner" },
  { photo: "/images/about/partner-3.webp", name: "Sid Raman", role: "Head of Auvant AI" },
];

export default function PartnersSection({
  eyebrow = "Meet Our Team",
  heading = "The partners who sign every recommendation.",
  text = "Former CFOs, treasurers and strategy partners who have sat where you sit, and still answer for every recommendation they make.",
  people = PEOPLE,
  count = "200+",
  countLabel = "CFOs Advised This Year",
  button = { text: "Talk To Our Team", link: "/contact" },
}) {
  return (
    <section id="partners" className="section-tint py-12 md:py-16 large:py-20">
      <Container className="flex flex-col gap-10 large:gap-16">
        <div className="flex flex-col gap-6 large:flex-row large:items-end large:justify-between large:gap-20" fd-parent="">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 fd-animate="heading-reveal" className="heading-h2 max-w-[37.5rem]">{heading}</h2>
          </div>
          <p className="max-w-[28.5rem] text-large text-muted">{text}</p>
        </div>

        <ul className="grid gap-5 xsmall:grid-cols-2 medium:grid-cols-4" fd-parent="">
          {people.map((person) => (
            <li key={person.name}>
              <TeamCard {...person} />
            </li>
          ))}
          <li>
            <div className="relative flex aspect-[305/400] flex-col justify-between overflow-hidden rounded-lg bg-[#92bf86] p-5">
              <Image src="/images/about/join-glow.svg" alt="" fill className="pointer-events-none object-cover" />
              <div className="relative flex flex-col gap-2 text-white">
                <div className="flex">
                  {[1, 2, 3].map((n) => (
                    <Image key={n} src={`/images/about/advisor-${n}.png`} alt="" width={41} height={41} className="-ml-3 w-[2.573rem] first:ml-0" />
                  ))}
                </div>
                <p className="max-w-[13.625rem] text-[1.25rem] leading-[1.2]">
                  <span className="font-medium">{count}</span> {countLabel}
                </p>
              </div>
              <Button {...button} variant="secondary" caret className="relative w-full justify-center" />
            </div>
          </li>
        </ul>
      </Container>
    </section>
  );
}
