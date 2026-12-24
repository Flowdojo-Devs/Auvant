import Container from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";

// Pages without a design or route yet point to "#".
const columns = [
  { title: "Product", links: ["Capital modeling", "Scenario planning", "Deal pipeline", "Board materials", "Data room", "Auvant AI"] },
  { title: "Company", links: ["Customers", "Pricing", "Careers", "Security"] },
  { title: "Resources", links: ["Docs", "API", "Changelog", "Status", "Insights"] },
];
const routes = {
  Insights: "/insights",
  "Capital modeling": "/products/capital-modelling",
  "Scenario planning": "/products/scenario-planning",
  "Board materials": "/products/board-materials",
  "Auvant AI": "/products/auvant-ai",
};

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-background">
      <Container className="flex flex-col gap-12 pt-16 large:flex-row large:justify-between">
        <div className="flex max-w-[22.25rem] flex-col justify-between gap-8">
          <div className="space-y-4">
            <Link href="/" aria-label="Auvant home" className="flex w-fit">
              <Image src="/images/auvant-logo.svg" alt="Auvant" width={120} height={23} className="w-full max-w-[7.5rem]" />
            </Link>
            <p className="text-body text-muted">
              AI-powered capital advisory for finance teams who need decisions they can defend.
            </p>
          </div>
          <p className="text-body font-medium">© Auvant {new Date().getFullYear()} - All Rights Reserved</p>
        </div>

        <div className="grid grid-cols-2 gap-10 small:flex small:gap-20">
          {columns.map((column) => (
            <div key={column.title} className="space-y-4 small:min-w-30">
              <p className="heading-h6">{column.title}</p>
              <ul className="text-body space-y-2 text-muted">
                {column.links.map((label) => (
                  <li key={label}>
                    <Link href={routes[label] ?? "#"} className="link-underline transition-colors hover:text-foreground">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Figma wordmark; only its top half shows, as on the About page design (111 of 223) */}
      <div className="mt-[2.3125rem] aspect-[1417/111] overflow-hidden" aria-hidden="true">
        <Image src="/images/auvant-wordmark.svg" alt="" width={1417} height={223} className="w-full" />
      </div>
    </footer>
  );
}
