import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function ArticleHeroSection({ title, category, excerpt, author, minutes, date, image }) {
  return (
    <section className="py-10">
      <Container className="flex flex-col gap-10">
        <Link href="/insights" className="group text-small flex w-fit items-center gap-2 font-medium text-primary transition-colors hover:text-green">
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          Back To All Insights
        </Link>

        <div className="grid items-center gap-10 large:grid-cols-2">
          <div className="flex flex-col items-start gap-6" fd-parent="">
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge">{category}</span>
              <p className="text-body text-muted">{[date, `${minutes} min read`].filter(Boolean).join(" · ")}</p>
            </div>
            <h1 fd-animate="heading-reveal" className="heading-h2">{title}</h1>
            <p className="max-w-[31.5rem] text-large text-muted">{excerpt}</p>
            <div className="flex items-center gap-3">
              <Image src={author.photo} alt="" width={40} height={40} className="size-10 rounded-md" />
              <p className="text-large font-medium text-primary">{author.name}</p>
            </div>
          </div>

          <div className="relative aspect-[5/3] overflow-hidden rounded-lg border border-border" fd-parent="" fd-self="">
            <Image src={image} alt="" fill loading="eager" fetchPriority="high" sizes="(min-width: 62rem) 39rem, 100vw" className="object-cover" />
          </div>
        </div>
      </Container>
    </section>
  );
}
