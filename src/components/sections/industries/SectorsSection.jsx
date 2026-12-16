import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import SectorCard from "@/components/ui/SectorCard";
import { rise } from "@/components/ui/rise";

const sector = (name, text, tags) => ({
  icon: `/images/industries/sector-${name.toLowerCase()}.svg`,
  title: name,
  text,
  tags,
  link: "#",
});

const SECTORS = [
  sector("Energy", "Long-horizon capital plans, project finance and transition spend.", ["Refinancing", "Project Finance", "Transition Capex"]),
  sector("Industrials", "Multi-entity groups with layered debt and tight covenants.", ["Capital Structure", "Covenants", "Carve-Outs"]),
  sector("Healthcare", "Pipeline bets, regulatory timing and long payback periods.", ["Portfolio Strategy", "R&D Allocation", "Licensing"]),
  sector("Technology", "Contested valuations, strategic deals and capital returns.", ["M&A Valuation", "Growth Capital", "Buybacks"]),
  sector("Consumer", "Thin margins, seasonal cash cycles and large store networks.", ["Working Capital", "Store Portfolio", "Supplier Finance"]),
  sector("Automotive", "EV transition, plant footprint and supplier exposure.", ["Valuation", "Plant Footprint", "EV Transition"]),
];

export default function SectorsSection({
  eyebrow = "Our Sectors",
  heading = "Six sectors we know\nfrom the inside.",
  sectors = SECTORS,
}) {
  return (
    <section id="sectors" className="bg-[#f5f5f5] py-12 md:py-16 large:py-20">
      <Container className="flex flex-col gap-10 large:gap-16">
        <div className="flex flex-col items-center gap-6 text-center" fd-animate="fade-up">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="heading-h2 md:whitespace-pre-line">{heading}</h2>
        </div>

        <ul className="mx-auto grid w-full max-w-[72.625rem] gap-x-3 gap-y-4 md:grid-cols-2 large:grid-cols-3">
          {sectors.map((item, i) => (
            <li key={item.title} {...rise(i)} className={`relative hover:z-10 focus-within:z-10 ${i % 2 ? "[--tilt:5deg]" : ""}`}>
              <SectorCard {...item} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
