import Link from "next/link";
import { Band, Header } from "./bits";
import s from "./scenario.module.css";

const ITEMS = [
  { title: "Capital Modelling", text: "One live model of your debt, equity, cash flow and covenants.", href: "/products/capital-modelling", tone: "plain", kpi: "$240M", bars: [70, 45, 28] },
  { title: "The Platform", text: "Six modules, one workspace, and Auvant AI to answer in plain English.", href: "/platform", tone: "cool", kpi: "1.8x", bars: [55, 72, 40] },
  { title: "Industries", text: "How finance teams in your sector use Auvant on real mandates.", href: "/industries", tone: "warm", kpi: "+18%", bars: [38, 60, 76] },
];

/** Related pages: three tinted panels with a small card, a title with an arrow and a line of text. */
export default function RelatedSection({ items = ITEMS }) {
  return (
    <Band>
      <Header split={false} eyebrow="Related" first="Explore more of Auvant." second="Find your next move." />
      <ul className="grid gap-x-3 gap-y-10 large:grid-cols-3" fd-parent="">
        {items.map((item) => (
          <li key={item.title}>
            <Link href={item.href} className={`${s.link} flex flex-col gap-5`}>
              <div className={`${s.panel} min-h-[15rem]`} data-tone={item.tone} aria-hidden="true">
                <div className={`${s.card} flex w-full max-w-[15rem] flex-col gap-3 p-4`}>
                  <p className="text-[1.75rem] leading-none font-medium tracking-[-0.02em]">{item.kpi}</p>
                  {item.bars.map((w, i) => <span key={i} className="flex rounded-full bg-background-secondary"><span data-grow className="block rounded-full py-[0.1875rem]" style={{ width: `${w}%`, background: i === 1 ? "var(--color-green)" : "var(--color-neutral-40)", transformOrigin: "left" }} /></span>)}
                </div>
              </div>
              <div className="flex flex-col gap-2"><h3 className="heading-h5">{item.title} <span className={`${s.arrow} inline-block`}>↗</span></h3><p className="max-w-[18rem] text-body text-muted">{item.text}</p></div>
            </Link>
          </li>
        ))}
      </ul>
    </Band>
  );
}
