import Image from "next/image";
import Container from "@/components/ui/Container";
import ArticleSidebar from "./ArticleSidebar";

function Block({ type, id, text, items, src, caption }) {
  if (type === "h2") {
    return <h2 id={id} className="heading-h3 mt-6 scroll-mt-24">{text}</h2>;
  }
  if (type === "list") {
    return (
      <ul className="flex list-disc flex-col gap-3 pl-5 marker:text-green">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (type === "figure") {
    return (
      <figure className="my-4 flex flex-col gap-3">
        <div className="overflow-hidden rounded-lg border border-border bg-white p-3">
          {/* the chart's own title and labels are part of the image, so the caption doubles as its description */}
          <Image src={src} alt={caption} width={1840} height={598} sizes="(min-width: 62rem) 46rem, 100vw" />
        </div>
        <figcaption className="text-small text-muted">{caption}</figcaption>
      </figure>
    );
  }
  if (type === "note") {
    return <p className="rounded-lg border-l-2 border-green bg-green-tint px-4 py-3 text-primary">{text}</p>;
  }
  return <p>{text}</p>;
}

export default function ArticleBodySection({ blocks }) {
  const headings = blocks.filter((block) => block.type === "h2");

  return (
    <section className="py-12 md:py-16">
      {/* the site's usual entrance, on the whole article at once; its h2s do not animate on their own */}
      <Container fd-parent="" fd-self="" className="grid gap-12 large:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] large:gap-20">
        <ArticleSidebar headings={headings} />
        <div className="text-large flex max-w-[46rem] flex-col gap-4 text-foreground">
          {blocks.map((block, i) => (
            <Block key={i} {...block} />
          ))}
        </div>
      </Container>
    </section>
  );
}
