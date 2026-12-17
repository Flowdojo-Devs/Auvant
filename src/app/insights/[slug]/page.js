import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import ArticleBodySection from "@/components/sections/insights/ArticleBodySection";
import ArticleHeroSection from "@/components/sections/insights/ArticleHeroSection";
import { ARTICLES } from "@/components/sections/insights/articles";
import { BODIES } from "@/components/sections/insights/bodies";
import { CLOSING } from "@/components/sections/insights/closing";
import RelatedSection from "@/components/sections/insights/RelatedSection";
import ClosingSection from "@/components/sections/shared/ClosingSection";

const find = (slug) => ARTICLES.find((article) => article.slug === slug);

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const article = find((await params).slug);
  return article ? { title: `${article.title} - Auvant`, description: article.excerpt } : {};
}

export default async function InsightPage({ params }) {
  const article = find((await params).slug);
  if (!article) notFound();

  // the same topic first, then the ones that follow in the list
  const at = ARTICLES.indexOf(article);
  const others = [...ARTICLES.slice(at + 1), ...ARTICLES.slice(0, at)];
  const related = others.sort((a, b) => (b.category === article.category) - (a.category === article.category)).slice(0, 3);

  return (
    <>
      <Navbar />
      <main>
        <ArticleHeroSection {...article} />
        <ArticleBodySection blocks={BODIES[article.slug]} />
        <RelatedSection articles={related} />
        <ClosingSection {...CLOSING} />
      </main>
    </>
  );
}
