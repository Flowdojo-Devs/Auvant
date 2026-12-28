import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

export const metadata = {
  title: "Style guide - Auvant",
  description: "Auvant design tokens, typography and components.",
  robots: { index: false, follow: false },
};

const colors = [
  ["neutral-100 / primary", "bg-neutral-100", "#101010"],
  ["neutral-70 / muted", "bg-neutral-70", "#606060"],
  ["neutral-60 / subtle", "bg-neutral-60", "#878787"],
  ["neutral-40", "bg-neutral-40", "#D6D6D6"],
  ["neutral-30 / border", "bg-neutral-30", "#EDEDED"],
  ["neutral-20", "bg-neutral-20", "#F5F5F5"],
  ["surface", "bg-surface", "#FCFBFC"],
  ["neutral-10", "bg-neutral-10", "#FFFFFF"],
  ["green / secondary", "bg-green", "#65A358"],
  ["green-dark", "bg-green-dark", "#203433"],
  ["green-deep", "bg-green-deep", "#213534"],
  ["teal", "bg-teal", "#003946"],
  ["yellow", "bg-yellow", "#FFF080"],
  ["orange", "bg-orange", "#F97316"],
  ["success-bg", "bg-success-bg", "#F0F6EE"],
  ["watch-bg", "bg-watch-bg", "#FDF0DA"],
];

const type = [
  ["heading-h1", "Serif 52/60", "Know the numbers. Make the call with conviction."],
  ["heading-h2", "Serif 48/52", "One workspace for every capital decision"],
  ["heading-h3", "Serif 32/40", "See the risk before your lenders do."],
  ["heading-h4", "Geist Medium 24/28", "Covenant headroom 1.8x"],
  ["heading-h5", "Geist Medium 18/20", "Start from one version of the truth."],
  ["heading-h6", "Serif 18/22", "Product"],
  ["text-quote", "Geist 32/40", "We walked into the board meeting with one model."],
  ["text-stat", "Geist Medium 48/52", "$24.8B"],
  ["text-large", "Geist 16/24", "Auvant brings your ERP, treasury and board data into one live capital model."],
  ["text-body", "Geist 15/20", "Covenants, leverage and liquidity are monitored around the clock."],
  ["text-small", "Geist 14/16", "AI Capital Advisory for Enterprise Finance"],
  ["text-caption", "Geist 12/13.2", "Actual vs. plan across all client programs"],
];

function Block({ title, children }) {
  return (
    <section className="border-b border-border py-12">
      <Container className="space-y-8">
        <h2 className="heading-h3">{title}</h2>
        {children}
      </Container>
    </section>
  );
}

export default function StyleGuidePage() {
  // Internal reference: only available while developing, a 404 on the live site.
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <>
      <Navbar />
      <main>
        <Block title="Colors">
          <ul className="grid grid-cols-2 gap-4 small:grid-cols-4 large:grid-cols-8">
            {colors.map(([name, className, hex]) => (
              <li key={name} className="space-y-2">
                <div className={`aspect-[4/3] rounded-card border border-border ${className}`} />
                <p className="text-caption font-medium">{name}</p>
                <p className="text-caption text-muted">{hex}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Typography">
          <div className="space-y-6">
            {type.map(([className, spec, sample]) => (
              <div key={className} className="grid gap-2 large:grid-cols-[14rem_1fr]">
                <p className="text-caption text-muted">
                  .{className}
                  <br />
                  {spec}
                </p>
                <p className={className}>{sample}</p>
              </div>
            ))}
          </div>
          <p className="heading-h2 text-gradient-brand max-w-[43rem]">Choose the support your decision needs.</p>
          <Eyebrow>Built for the CFO Office</Eyebrow>
        </Block>

        <Block title="Buttons">
          <div className="flex flex-wrap items-center gap-4">
            <Button text="Book a Demo" link="/contact" caret />
            <Button text="Explore The Platform" link="#" variant="secondary" />
            <Button text="Book a Demo" link="/contact" size="sm" caret />
            <Button text="Explore The Platform" link="#" variant="link" caret />
            <Button text="Disabled" disabled />
          </div>
        </Block>

        <section className="bg-background-tertiary py-12 text-white">
          <Container className="space-y-6">
            <Eyebrow tone="light">Client Stories</Eyebrow>
            <h2 className="heading-h2 text-gradient-light max-w-[36.25rem]">Results told by the people who signed off.</h2>
            <p className="text-body text-neutral-40">Body copy on dark green.</p>
            <Button text="Book a Briefing" link="/contact" variant="secondary" caret />
          </Container>
        </section>

        <Block title="Form fields">
          <form className="grid max-w-xl gap-4">
            <label className="space-y-1.5">
              <span className="text-small block font-medium">Work email</span>
              <input className="input-field" type="email" name="email" autoComplete="email" placeholder="you@company.com" />
            </label>
            <label className="space-y-1.5">
              <span className="text-small block font-medium">Company</span>
              <input className="input-field" name="company" autoComplete="organization" aria-invalid="true" aria-describedby="company-error" />
              <span id="company-error" className="field-error block">Enter your company name.</span>
            </label>
            <label className="space-y-1.5">
              <span className="text-small block font-medium">Message</span>
              <textarea className="input-field" name="message" rows={4} />
            </label>
          </form>
        </Block>

        <Block title="Pills and badges">
          <div className="flex flex-wrap items-center gap-3">
            <span className="pill">Advisory Retainer</span>
            <span className="badge">Ready</span>
            <span className="badge-neutral">3 Scenarios</span>
            <span className="badge-watch">Watch</span>
          </div>
        </Block>

        <Block title="Radius and shadows">
          <div className="grid grid-cols-2 gap-6 small:grid-cols-4">
            {[
              ["rounded-chip shadow-soft", "6px · soft"],
              ["rounded-card shadow-card", "8px · card"],
              ["rounded-panel shadow-tab", "12px · tab"],
              ["rounded-card shadow-ring border-green", "8px · active ring"],
            ].map(([className, label]) => (
              <div key={label} className={`border border-border p-6 ${className}`}>
                <p className="text-caption">{label}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Spacing and containers">
          <p className="text-body text-muted">
            Container 1280px. Side gutter 20px mobile, 32px tablet, 80px desktop. Section padding 48px, 64px, 80px.
          </p>
          <div className="rounded-card bg-green-tint p-4 text-caption">container-xlarge</div>
        </Block>
      </main>
    </>
  );
}
