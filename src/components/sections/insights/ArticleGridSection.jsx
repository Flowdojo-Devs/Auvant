"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import ArticleCard from "@/components/ui/ArticleCard";
import Container from "@/components/ui/Container";
import Pagination from "@/components/ui/Pagination";
import { rise } from "@/components/ui/rise";
import { ARTICLES, CATEGORIES } from "./articles";

const ALL = "All Insights";
const PER_PAGE = 9;

export default function ArticleGridSection({ articles = ARTICLES, categories = CATEGORIES }) {
  const ref = useRef(null);
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const term = query.trim().toLowerCase();
  const results = articles.filter(
    (a) =>
      (category === ALL || a.category === category) &&
      (!term || `${a.title} ${a.excerpt} ${a.author.name}`.toLowerCase().includes(term)),
  );
  const pages = Math.ceil(results.length / PER_PAGE);
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const goTo = (next) => {
    setPage(next);
    // back to the top of the grid if it has scrolled away
    if (ref.current.getBoundingClientRect().top < 0) ref.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={ref} className="py-12 md:py-16 large:py-20">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-7" fd-parent="" fd-self="">
          <div className="flex flex-col gap-4 large:flex-row large:items-center large:justify-between">
            <div role="group" aria-label="Filter by topic" className="flex max-w-full self-start overflow-x-auto rounded-full border border-border bg-[#f5f5f5] p-0.5">
              {[ALL, ...categories].map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={name === category}
                  onClick={() => {
                    setCategory(name);
                    setPage(1);
                  }}
                  className="flex-none cursor-pointer rounded-full px-3 py-2 text-base leading-none text-muted transition-colors hover:text-primary aria-pressed:bg-white aria-pressed:font-medium aria-pressed:text-primary aria-pressed:shadow-[0_0.25rem_0.125rem_-0.25rem_#0000001f]"
                >
                  {name}
                </button>
              ))}
            </div>
            <label className="flex w-full items-center gap-1.5 rounded-full border border-border bg-white px-3 py-2.5 focus-within:border-green large:max-w-[25rem]">
              <Image src="/images/insights/search.svg" alt="" width={16} height={16} className="w-4 flex-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search Insights"
                aria-label="Search insights"
                className="min-w-0 flex-1 bg-transparent text-sm leading-[1.143] text-primary outline-none placeholder:text-muted"
              />
            </label>
          </div>

          {shown.length ? (
            <ul key={`${category}-${page}`} className="grid gap-x-3 gap-y-6 md:grid-cols-2 large:grid-cols-3">
              {shown.map((article, i) => (
                <li key={article.id} {...rise(i)}>
                  <ArticleCard {...article} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-16 text-center text-muted">No insights match your search.</p>
          )}
        </div>

        <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between" fd-parent="" fd-self="">
          <p className="text-sm text-muted" aria-live="polite">
            Showing <span className="font-medium text-black">{shown.length}</span> of{" "}
            <span className="font-medium text-black">{results.length}</span> Results
          </p>
          {pages > 1 && <Pagination page={page} total={pages} onChange={goTo} />}
        </div>
      </Container>
    </section>
  );
}
