import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { ARTICLES } from "./articles";

// each row finds an article by the start of its title, then shows the full title and links to it
const rows = (...titles) =>
  titles.map((title) => {
    const article = ARTICLES.find((a) => a.title.toLowerCase().includes(title.toLowerCase()));
    return { title: article?.title ?? title, link: article?.link ?? "/insights" };
  });

const PATHS = [
  {
    icon: "chart",
    title: "Funding the next two years",
    text: "For CFOs and treasurers planning refinancing and liquidity.",
    articles: rows("Funding the next two years", "The 2028 refinancing wall", "Building one version of the numbers"),
  },
  {
    icon: "sign",
    title: "Questions before you sign",
    text: "For board members who want to test a recommendation before voting.",
    articles: rows("What boards miss in mid-market valuation", "Covenant headroom: the early-warning metric", "How we review every AI answer"),
  },
  {
    icon: "tablet",
    title: "Watching the ratios daily",
    text: "For finance teams tracking covenants, cash and early warning signs.",
    articles: rows("Covenant headroom: the early-warning metric", "A listed industrial cuts leverage by a full turn", "Building one version of the numbers"),
  },
];

export default function ReadingPathsSection({
  eyebrow = "Reading Paths",
  heading = "Start where you sit\nat the table",
  paths = PATHS,
}) {
  return (
    <section id="reading-paths" className="py-12 md:py-16 large:py-[6.25rem]">
      <Container className="flex flex-col gap-10 large:gap-16">
        <div className="flex flex-col items-center gap-6 text-center" fd-parent="">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 fd-animate="heading-reveal" className="heading-h2 md:whitespace-pre-line">{heading}</h2>
        </div>

        <ul className="grid gap-3 large:grid-cols-3" fd-parent="">
          {paths.map((path, i) => (
            <li
              key={path.title}
              className="flex flex-col justify-between gap-10 rounded-lg border border-border bg-white p-6 shadow-[0_0.25rem_0.25rem_#82828214] transition-[border-color,box-shadow] duration-300 hover:border-green hover:shadow-[0_0_0_0.25rem_#65a3581a]"
            >
              <div className="flex flex-col items-start gap-6">
                <span className="flex rounded-md bg-gradient-to-b from-[#f5f5f5] to-white p-1.5 shadow-[0_0.25rem_0.5rem_#67676714]">
                  <Image src={`/images/insights/path-${path.icon}.svg`} alt="" width={24} height={24} className="w-6 flex-none" />
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="font-sans text-xl font-medium capitalize leading-none text-primary">{path.title}</h3>
                  <p className="max-w-[17.5rem] text-[0.9375rem] leading-[1.333] text-muted">{path.text}</p>
                </div>
              </div>

              <ul className="flex flex-col gap-2">
                {path.articles.map((article) => (
                  <li key={article.title} className="border-b border-border">
                    <Link href={article.link} className="group flex items-center justify-between gap-3 py-2">
                      <span className="text-[0.9375rem] capitalize leading-[1.067] text-[#383838] transition-colors group-hover:text-green">
                        {article.title}
                      </span>
                      <Image
                        src="/images/insights/path-caret.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="w-4 flex-none transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
