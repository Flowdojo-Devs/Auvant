import Container from "@/components/ui/Container";
import LogoCard from "@/components/ui/LogoCard";

// width and height are the size each logo is drawn at in the design
const logo = (name, file, width, height) => ({ name, logo: { src: `/images/about/logos/${file}`, width, height } });

const CLIENTS = [
  logo("Arrington Capital", "arrington.svg", 88, 31),
  logo("Blocelerate", "blocelerate.svg", 126, 22),
  logo("Blocktower", "blocktower.svg", 148, 20),
  logo("Borderless", "borderless.svg", 123, 32),
  logo("Coinbase", "coinbase.svg", 110, 19),
  logo("Feynman Point Asset Management", "feynman.svg", 137, 28),
  logo("Spartan", "spartan.svg", 128, 19),
  logo("Circle", "circle.svg", 106, 27),
  logo("IOSG Ventures", "iosg.png", 144, 50),
  logo("Modular Capital", "modular.png", 167, 58),
  logo("TRGC", "trgc.svg", 109, 22),
  logo("Scytale Digital", "scytale.png", 184, 64),
];

export default function ClientsSection({ heading = "Trusted by the boards and finance teams", clients = CLIENTS }) {
  return (
    <section className="py-12 large:py-[3.75rem]">
      <Container className="flex flex-col items-center gap-6">
        <h2 fd-animate="heading-reveal" className="heading-h3 text-center leading-[1.625]">{heading}</h2>
        <ul className="grid w-full max-w-[71.25rem] grid-cols-2 border-t border-l border-border medium:grid-cols-4" fd-parent="" fd-stagger="0.08">
          {clients.map((client) => (
            <li key={client.name} className="border-r border-b border-border">
              <LogoCard {...client} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
