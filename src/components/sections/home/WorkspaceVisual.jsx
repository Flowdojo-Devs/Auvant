import Image from "next/image";
import LiveChart from "./LiveChart";
import { rise } from "@/components/ui/rise";


const Delta = ({ children }) => <span className="rounded-md bg-success-bg px-1.5 py-0.5 leading-[1.33] text-green">{children}</span>;

const MONTHS = ["Sept 23", "Sept 29", "Oct 5", "Oct 11", "Oct 17", "Oct 23", "Oct 27"];

function ChartBody() {
  return (
    <div {...rise(3)}>
      <div className="p-4 text-[0.625rem] leading-[1.1] text-muted">
        <div className="relative pl-9">
          {["$70M", "$50M", "$30M", "$10M"].map((label, i) => (
            <p key={label} className="absolute inset-x-0 flex -translate-y-1/2 items-center gap-2" style={{ top: `${i * 33.3}%` }}>
              {label}
              <span className="flex-1 border-t border-dashed border-border" />
            </p>
          ))}
          <LiveChart className="relative block h-auto w-full overflow-hidden" />
        </div>
        <div className="flex justify-between pt-2 pl-8">
          {MONTHS.map((month) => (
            <span key={month}>{month}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function RowsBody({ rows }) {
  return (
    <ul className="px-4 pt-3 pb-2">
      {rows.map(([label, value], i) => (
        <li key={label} {...rise(3 + i * 0.5)}>
          <p className="flex justify-between gap-3 border-t border-border py-3 text-[0.75rem] leading-[1.33] text-muted">
            {label}
            <span className="font-medium text-primary">
              <span data-count>{value}</span>
            </span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function WorkspaceVisual({ visual }) {
  const { title, subtitle, filter, metricLabel, metric, delta, rows, notice } = visual;

  return (
    <div className="relative flex w-full max-w-[30rem] flex-col items-end gap-4">
      <div {...rise(0)} className="w-full overflow-hidden rounded-lg border border-border bg-white">
        <div {...rise(1)}>
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
            <div>
              <p className="text-[0.875rem] leading-[1.2] font-medium tracking-[-0.02em]">{title}</p>
              <p className="text-caption text-muted">{subtitle}</p>
            </div>
            <span className="flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-[0.75rem] leading-[1.5] font-medium">
              {filter}
              <Image src="/images/workspace/caret.svg" alt="" width="12" height="12" />
            </span>
          </div>
        </div>

        <div {...rise(2)}>
          <div className="flex flex-wrap items-end justify-between gap-3 px-4 pt-4">
            <div>
              <p className="text-caption text-muted">{metricLabel}</p>
              <p className="mt-1 flex items-end gap-2 text-[0.75rem]">
                <span className="text-[1.375rem] leading-none font-medium tracking-[-0.02em]">
                  <span data-count>{metric}</span>
                </span>
                <Delta>
                  <span data-count>{delta}</span>
                </Delta>
              </p>
            </div>
            {rows ? null : (
              <p className="flex gap-3 text-caption">
                <span className="flex items-center gap-1.5"><i className="rounded-full bg-chart-actual p-1" />Actual</span>
                <span className="flex items-center gap-1.5"><i className="rounded-full bg-primary p-1" />Plan</span>
              </p>
            )}
          </div>
        </div>

        {rows ? <RowsBody rows={rows} /> : <ChartBody />}
      </div>

      <div {...rise(5)}>
        <div className="flex items-center gap-2 rounded-lg bg-white py-2 pr-3 pl-2">
          {notice.icon === "synced" ? (
            <span className="rounded-md bg-green p-1">
              <Image width={24} height={24} src="/images/feature/synced.svg" alt="" className="w-6" />
            </span>
          ) : (
            <span className="rounded-lg bg-notice p-2">
              <Image src="/images/workspace/warning.svg" alt="" width="16" height="16" />
            </span>
          )}
          <div className="text-[0.75rem] leading-[1.33] text-muted">
            <p className="text-[0.875rem] leading-[1.2] font-medium tracking-[-0.02em] text-primary">{notice.title}</p>
            <p>{notice.text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
