import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { CaseBody, CaseHero, CaseOverview, CaseQuote, MoreCases } from "@/components/sections/cases/CaseStudy";
import { CASES } from "@/components/sections/cases/cases";
import ClosingSection from "@/components/sections/shared/ClosingSection";

const find = (slug) => CASES.find((c) => c.slug === slug);

export function generateStaticParams() {
  return CASES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const c = find((await params).slug);
  return c ? { title: `${c.title} - Auvant`, description: `${c.summary}. ${c.note}` } : {};
}

export default async function CaseStudyPage({ params }) {
  const c = find((await params).slug);
  if (!c) notFound();
  return (
    <>
      <Navbar />
      <main>
        <CaseHero c={c} />
        <CaseOverview c={c} />
        <CaseBody c={c} />
        <CaseQuote c={c} />
        <MoreCases slug={c.slug} />
        <ClosingSection heading="Your next capital decision, made with confidence." text="Book a 45-minute briefing with a senior partner and see how we would approach your mandate." button={{ text: "Book a Briefing", link: "/contact" }} />
      </main>
    </>
  );
}
