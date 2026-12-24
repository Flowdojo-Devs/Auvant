import Container from "@/components/ui/Container";
import Image from "next/image";
import ScrubText from "../about/ScrubText";

/** One client quote, centred. Defaults to the first story from the Home page (the approved one). */
export default function QuoteSection({
  logo = "/images/stories/palantir.svg",
  logoAlt = "Palantir",
  quote = "“We walked into the board meeting with one model, three tested scenarios and a clear recommendation. The refinancing was approved in a single session.”",
  name = "Group CFO",
  role = "Listed Industrial Group, Europe",
  avatar = "/images/stories/client-1.jpg",
}) {
  return (
    <section className="border-b border-border py-14 md:py-20">
      <Container className="flex flex-col items-center gap-8 text-center" fd-parent="">
        {logo && <Image width={140} height={32} src={logo} alt={logoAlt} className="w-28 brightness-0" />}
        <blockquote className="max-w-[44rem]">
          <ScrubText text={quote} className="font-heading text-[1.75rem] leading-[1.2] tracking-[-0.02em] large:text-[2.5rem]" />
        </blockquote>
        <div className="flex items-center gap-3 text-left">
          <Image width={96} height={96} src={avatar} alt="" className="h-12 w-12 rounded-full object-cover" />
          <p className="flex flex-col"><span className="text-body font-medium">{name}</span><span className="text-caption text-muted">{role}</span></p>
        </div>
      </Container>
    </section>
  );
}
