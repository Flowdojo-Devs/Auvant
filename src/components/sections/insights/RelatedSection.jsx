import ArticleCard from "@/components/ui/ArticleCard";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function RelatedSection({ heading = "More Insights", articles }) {
  return (
    <section className="section-tint py-12 md:py-16 large:py-20">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-wrap items-center justify-between gap-4" fd-parent="">
          <h2 fd-animate="heading-reveal" className="heading-h2">{heading}</h2>
          <Button text="All Insights" link="/insights" caret />
        </div>
        <ul className="grid gap-x-3 gap-y-6 md:grid-cols-2 large:grid-cols-3" fd-parent="">
          {articles.map((article) => (
            <li key={article.id}>
              <ArticleCard {...article} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
