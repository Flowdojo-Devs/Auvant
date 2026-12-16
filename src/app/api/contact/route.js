import { NextResponse } from "next/server";

const MAX = { name: 100, email: 254, field: 200, message: 5000 };

const clean = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const form = await request.formData().catch(() => null);
  if (!form) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (clean(form.get("website"), 50)) {
    return NextResponse.redirect(new URL("/contact?sent=1", request.url), 303);
  }

  const data = {
    name: clean(form.get("name"), MAX.name),
    email: clean(form.get("email"), MAX.email),
    lookingFor: clean(form.get("lookingFor"), MAX.field),
    language: clean(form.get("language"), MAX.field),
    message: clean(form.get("message"), MAX.message),
  };

  if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ error: "Invalid name or email" }, { status: 400 });
  }

  // TODO: deliver `data` (email provider / CRM) and add rate limiting
  // (e.g. Upstash / Vercel WAF). Nothing is stored or sent yet, so do not
  // report success to the user.
  return NextResponse.json(
    { error: "Contact form delivery is not configured" },
    { status: 503 },
  );
}
