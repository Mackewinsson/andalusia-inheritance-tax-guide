import { useId } from "react";
import type { ComparisonTableData } from "@/types/seo";

interface ComparisonTableProps {
  table: ComparisonTableData;
}

export function ComparisonTable({ table }: ComparisonTableProps) {
  const captionId = useId();

  return (
    <section className="min-w-0">
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={captionId}
        className="w-full max-w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm"
      >
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <caption
            id={captionId}
            className="border-b border-slate-200 bg-slate-50 px-5 py-4 text-left text-base font-bold text-slate-900"
          >
            {table.caption}
          </caption>
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
            <tr>
              {table.headers.map((header) => (
                <th key={header} scope="col" className="px-5 py-3.5 font-semibold whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {table.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={
                  row.highlighted
                    ? "bg-amber-50/80 font-semibold text-slate-900"
                    : "hover:bg-slate-50 text-slate-600 transition-colors"
                }
              >
                {row.cells.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-5 py-3.5 ${
                      cellIndex === 0
                        ? row.highlighted
                          ? "font-bold text-[var(--theme-accent)]"
                          : "font-semibold text-slate-900"
                        : ""
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.footnote ? (
        <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{table.footnote}</p>
      ) : null}
    </section>
  );
}
