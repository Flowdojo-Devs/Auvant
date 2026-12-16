import Image from "next/image";

// first page, last page and the ones around the current page; "…" for the gaps
function pageList(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "…", total];
  if (page >= total - 3) return [1, "…", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "…", page - 1, page, page + 1, "…", total];
}

const CELL = "flex min-h-[2.125rem] min-w-[2.125rem] items-center justify-center rounded border p-1.5 text-sm leading-[1.429]";

/** <Pagination page={1} total={6} onChange={setPage} /> */
export default function Pagination({ page, total, onChange }) {
  const arrow = (label, icon, target) => (
    <button
      type="button"
      className={`${CELL} cursor-pointer border-transparent disabled:cursor-default disabled:opacity-30`}
      aria-label={label}
      disabled={target < 1 || target > total}
      onClick={() => onChange(target)}
    >
      <Image src={icon} alt="" width={20} height={20} className="w-5 flex-none" />
    </button>
  );

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center gap-2">
      {arrow("Previous page", "/images/insights/page-prev.svg", page - 1)}
      {pageList(page, total).map((item, i) =>
        item === "…" ? (
          <span key={`gap-${i}`} className={`${CELL} border-border text-primary`}>…</span>
        ) : (
          <button
            key={item}
            type="button"
            aria-current={item === page ? "page" : undefined}
            className={`${CELL} cursor-pointer border-border bg-white text-primary transition-colors hover:border-green aria-[current]:border-green aria-[current]:bg-green aria-[current]:text-white`}
            onClick={() => onChange(item)}
          >
            {item}
          </button>
        ),
      )}
      {arrow("Next page", "/images/insights/page-next.svg", page + 1)}
    </nav>
  );
}
