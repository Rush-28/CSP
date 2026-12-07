interface DataTableProps {
  title?: string;
  headers: string[];
  rows: string[][];
  footerNote?: string;
}

export function DataTable({ title, headers, rows, footerNote }: DataTableProps) {
  return (
    <div className="my-5 print-avoid-break">
      {title && (
        <h4 className="text-sm sm:text-base font-semibold text-[#142B4F] mb-2.5">
          {title}
        </h4>
      )}

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#142B4F] text-white">
                {headers.map((header, idx) => (
                  <th
                    key={idx}
                    scope="col"
                    className="px-4 py-3 font-semibold text-xs sm:text-[13px] tracking-tight border-r border-white/10 last:border-r-0 whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={
                    rIdx % 2 === 1
                      ? 'bg-[#F8FAFC] hover:bg-slate-100/70 transition-colors'
                      : 'bg-white hover:bg-slate-50 transition-colors'
                  }
                >
                  {headers.map((_, cIdx) => {
                    const cell = row[cIdx] ?? '';
                    const isFirstCol = cIdx === 0;
                    const isEmpty = cell.trim() === '';
                    return (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 align-top text-xs sm:text-[13.5px] leading-relaxed border-r border-slate-200/80 last:border-r-0 tabular-nums ${
                          isFirstCol ? 'font-medium text-[#142B4F]' : 'text-[#1E293B]'
                        }`}
                      >
                        {isEmpty ? (
                          <span className="inline-block min-h-[1.25rem]" aria-label="Empty observation cell" />
                        ) : (
                          cell
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {footerNote && (
        <p className="mt-2 text-xs sm:text-sm italic text-slate-600 leading-relaxed">
          {footerNote}
        </p>
      )}
    </div>
  );
}
