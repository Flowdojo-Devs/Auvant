import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import ArticleBodySection from "../insights/ArticleBodySection";
import s from "../industries/Results.module.css";
import { CASES } from "./cases";

/** Hero: sector and client, title, one-line result and the photo with its headline figure. */
export function CaseHero({ c }) {
  return (
    <section className="py-10">
      <Container className="flex flex-col gap-10">
        <Link href="/industries" className="group text-small flex w-fit items-center gap-2 font-medium text-primary transition-colors hover:text-green">
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          Back To Industries
        </Link>
        <div className="grid items-center gap-10 large:grid-cols-2">
          <div className="flex flex-col items-start gap-6" fd-parent="">
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge">{c.sector}</span>
              <p className="text-body text-muted">{c.client}</p>
            </div>
            <h1 fd-animate="heading-reveal" className="heading-h2">{c.title}</h1>
            <p className="max-w-[31.5rem] text-large text-muted">{c.summary}. {c.note}</p>
          </div>
          <div className="relative aspect-[5/3] overflow-hidden rounded-lg border border-border" fd-parent="" fd-self="">
            <Image src={c.image} alt="" fill loading="eager" fetchPriority="high" sizes="(min-width: 62rem) 39rem, 100vw" className="object-cover" />
            <div className="absolute inset-x-3 bottom-3 flex flex-col gap-1 rounded-md bg-neutral-100/80 p-4 text-white backdrop-blur-sm">
              <p className="text-5xl font-medium leading-none">{c.value}</p>
              <p className="text-base font-medium">{c.label}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Overview: client, sector, mandate and timeline in one row. */
export function CaseOverview({ c }) {
  return (
    <section className="py-6">
      <Container>
        <dl className="grid gap-x-8 gap-y-6 rounded-lg border border-border bg-white p-6 small:grid-cols-2 large:grid-cols-[1.35fr_0.8fr_1.6fr_0.95fr] large:gap-0 large:p-0" fd-parent="">
          {c.overview.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1 large:border-l large:border-border large:px-6 large:py-5 large:first:border-l-0"><dt className="text-caption uppercase tracking-[0.04em] text-subtle">{k}</dt><dd className="text-body font-medium text-primary large:whitespace-nowrap">{v}</dd></div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/** The article layout used by Insights: table of contents on the left, the text on the right. */
export function CaseBody({ c }) {
  const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const blocks = c.sections.flatMap((sec) => [{ type: "h2", id: slug(sec.title), text: sec.title }, ...sec.text.map((text) => ({ type: "p", text }))]);
  return <ArticleBodySection blocks={blocks} />;
}

/** The client's words, in the green panel used for results on the Industries page. */
export function CaseQuote({ c }) {
  return (
    <section className="py-6">
      <Container>
        <div className={`${s.panel} relative isolate overflow-hidden`} fd-parent="" fd-self="">
          {/* decorative logo mark, light so it never competes with the quote */}
          <Image src="/images/cases/mark.svg" alt="" width={52} height={52} aria-hidden="true" className="pointer-events-none absolute -right-6 top-1/2 -z-10 w-48 -translate-y-1/2 opacity-[0.08] small:w-56 large:right-8 large:w-60" />
          <blockquote className="max-w-[44rem] text-xl font-medium leading-[1.5] text-white md:text-2xl">“{c.quote}”</blockquote>
          <div className="mt-8 flex max-w-[44rem] flex-col gap-1 border-t border-white/20 pt-6 md:max-w-[65%]">
            <p className="text-sm font-medium text-white">{c.who}</p>
            <p className="text-xs text-[#c2c2c2]">{c.where}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** The other three case studies. */
export function MoreCases({ slug }) {
  return (
    <section className="py-12 large:py-20">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
          <Eyebrow>More Case Studies</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2">Every mandate is judged on one number.</h2>
        </div>
        <ul className="grid gap-3 md:grid-cols-3" fd-parent="">
          {CASES.filter((x) => x.slug !== slug).map((x) => (
            <li key={x.slug}>
              <Link href={`/case-studies/${x.slug}`} className={s.card}>
                <span className={s.tag}>{x.sector}</span>
                <span className="block text-5xl font-medium leading-[1.083] text-primary">{x.value}</span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-base font-medium capitalize leading-tight text-primary">{x.label}</span>
                  <span className="text-sm leading-[1.286] text-muted">{x.note}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
