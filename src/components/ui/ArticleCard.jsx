import Image from "next/image";
import Link from "next/link";

/** <ArticleCard category title excerpt image author={{ name, photo }} minutes date link /> */
export default function ArticleCard({ category, title, excerpt, image, author, minutes, date, link }) {
  return (
    <Link
      href={link}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-white shadow-[0_0.25rem_0.25rem_#82828214] transition-shadow duration-300 hover:shadow-[0_0.75rem_2rem_#82828233]"
    >
      <div className="relative aspect-[5/3] overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 62rem) 26rem, (min-width: 48rem) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
        <span className="absolute left-4 top-4 rounded-md border border-border bg-white px-2.5 py-1 text-xs leading-[1.167] text-primary">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex flex-1 flex-col gap-2">
          <h3 className="max-w-[20rem] font-sans text-lg font-medium capitalize leading-[1.333] text-primary">{title}</h3>
          <p className="text-[0.9375rem] leading-[1.333] text-muted">{excerpt}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <Image src={author.photo} alt="" width={32} height={32} className="size-8 rounded-md" />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium leading-none tracking-[-0.02em] text-black">{author.name}</p>
              <p className="text-xs leading-[1.1] text-muted">{[`${minutes} min read`, date].filter(Boolean).join(" · ")}</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 text-sm font-medium leading-[1.143] text-green">
            Read More
            <Image
              src="/images/insights/caret-green.svg"
              alt=""
              width={16}
              height={16}
              className="w-4 flex-none transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
