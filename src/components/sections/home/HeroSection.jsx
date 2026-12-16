import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import HeroDashboard from "./HeroDashboard";

// Props mirror the future Sanity fields.
export default function HeroSection({
  badge = "New",
  tagline = "AI Capital Advisory for Enterprise Finance",
  heading = "Know the numbers. Make the call with conviction.",
  description = "Auvant brings your ERP, treasury and board data into one live capital model, then pairs AI analysis with senior partners. See risk early, test every option and take a decision to the board you can defend.",
  buttons = [
    { text: "Book a Demo", link: "/contact", variant: "primary", caret: true },
    { text: "Explore The Platform", link: "#", variant: "secondary" },
  ],
}) {
  return (
    <section className="flex flex-col gap-10 pt-12 pb-6 md:pt-16 large:gap-16 large:pt-20 large:pb-10">
      <Container className="flex flex-col gap-6 large:flex-row large:items-end large:justify-between">
        <div className="flex max-w-[42.75rem] flex-col items-start gap-6" fd-parent="">
          <p className="text-small flex items-center gap-1.5">
            <span className="rounded-full bg-green px-1.5 py-0.5 text-[0.625rem] leading-[1.2] text-white uppercase">{badge}</span>
            {tagline}
          </p>
          <h1 fd-animate="heading-reveal" className="heading-h1">{heading}</h1>
        </div>

        <div className="flex max-w-[33.875rem] flex-col items-start gap-6" fd-parent="">
          <p className="text-large text-muted">{description}</p>
          <div className="flex flex-wrap gap-3">
            {buttons.map((button) => (
              <Button key={button.text} {...button} />
            ))}
          </div>
        </div>
      </Container>

      <div className="mx-auto w-full max-w-[85rem] px-3 md:px-6 large:max-w-[90rem] large:px-10" fd-parent="" fd-self="">
        <HeroDashboard />
      </div>
    </section>
  );
}
