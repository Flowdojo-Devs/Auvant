import Link from "next/link";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";

const STEPS = [
  "We will contact you within 24 hours.",
  "If needed, we sign an NDA to keep your information confidential.",
  "A senior partner reviews your situation and proposes the next steps.",
];

function Field({ label, name, required = false, type = "text", ...props }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-large font-medium text-muted">
        {label}
        {required && <span className="text-error" aria-hidden="true"> *</span>}
      </span>
      <input className="input-line" name={name} type={type} required={required} {...props} />
    </label>
  );
}

/** Contact page hero: what happens next beside the form (posts to /api/contact). */
export default function ContactHeroSection({
  eyebrow = "Reach Out",
  heading = "We Are Listening",
  text = "We respond to every message within 24 hours. No bots, no templates - a real conversation with someone who has walked this path.",
  email = "auvant@email.in",
  stepsHeading = "What happens next?",
  steps = STEPS,
}) {
  return (
    <section className="section-tint py-12 md:py-16 large:py-20">
      <Container className="grid gap-10 large:grid-cols-2 large:items-start large:gap-20">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-start gap-4" fd-parent="">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 fd-animate="heading-reveal" className="heading-h1">{heading}</h1>
            <p className="max-w-[31.5rem] text-large text-muted">{text}</p>
            <a href={`mailto:${email}`} className="link-underline text-large font-medium text-primary">
              {email}
            </a>
          </div>

          <div className="flex flex-col gap-5 border-t border-dashed border-neutral-40 pt-8" fd-parent="" fd-self="">
            <h2 className="heading-h5 text-green">{stepsHeading}</h2>
            <ol className="flex flex-col">
              {steps.map((step, i) => (
                <li key={step} className="group flex gap-4">
                  <span className="flex flex-none flex-col items-center gap-1">
                    <span className="text-large font-medium text-primary">{String(i + 1).padStart(2, "0")}</span>
                    {/* the line to the next number; the last one keeps a short tail */}
                    <span className="flex-1 border-l border-green/60 group-last:min-h-6 group-last:flex-none" aria-hidden="true" />
                  </span>
                  <p className="min-h-16 text-large text-muted group-last:min-h-0">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <form
          className="grid gap-8 rounded-lg border border-border bg-white p-6 md:grid-cols-2 md:p-8"
          method="post"
          action="/api/contact"
          fd-parent=""
          fd-self=""
        >
          <Field label="First Name" name="firstName" required maxLength={100} autoComplete="given-name" />
          <Field label="Last Name" name="lastName" required maxLength={100} autoComplete="family-name" />
          <Field label="Work Email" name="email" type="email" required maxLength={254} autoComplete="email" />
          <Field label="Company" name="company" maxLength={200} autoComplete="organization" />

          <label className="flex flex-col gap-1 md:col-span-2">
            <span className="text-large font-medium text-muted">Message</span>
            <textarea className="input-line" name="message" rows={4} maxLength={5000} />
          </label>

          {/* honeypot */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <label className="flex items-start gap-3 text-large text-primary md:col-span-2">
            <input type="checkbox" name="consent" required className="mt-0.5 size-5 flex-none accent-green" />
            <span>
              I agree that Auvant may process my details to respond to my request.{" "}
              <Link href="#" className="text-green underline underline-offset-4">Privacy Policy</Link>
              <span className="text-error" aria-hidden="true"> *</span>
            </span>
          </label>

          <button type="submit" className="button-primary justify-self-start md:col-span-2">
            Let&rsquo;s Talk
          </button>
        </form>
      </Container>
    </section>
  );
}
