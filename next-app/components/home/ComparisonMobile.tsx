'use client';

/*
 * Phone version of the homepage comparison: instead of three long stacked cards, a
 * switch picks the alternative (privat / Händler), and every criterion shows that
 * alternative and Meinautoverkauf.de side by side.
 */
import { useState } from 'react';

type Row = { label: string; values: [string, string, string] };

export default function ComparisonMobile({ columns, rows }: { columns: readonly [string, string, string]; rows: Row[] }) {
  const [other, setOther] = useState<0 | 1>(0);

  return (
    <div className="md:hidden">
      <p id="vergleich-label" className="text-sm font-bold text-slate-500">
        Vergleichen mit
      </p>
      <div
        role="radiogroup"
        aria-labelledby="vergleich-label"
        className="mt-2 grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1"
      >
        {([0, 1] as const).map((i) => (
          <button
            key={columns[i]}
            type="button"
            role="radio"
            aria-checked={other === i}
            onClick={() => setOther(i)}
            className={`min-h-[44px] rounded-xl px-3 text-sm font-bold transition-colors ${
              other === i ? 'bg-white text-brand-dark shadow-sm' : 'text-slate-600'
            }`}
          >
            {columns[i]}
          </button>
        ))}
      </div>

      <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white">
        <div className="grid grid-cols-2 border-b border-slate-200 text-sm font-black max-[375px]:text-[13px]">
          <div className="px-4 py-3 text-brand-dark max-[375px]:px-2">{columns[other]}</div>
          <div className="bg-orange-50 px-4 py-3 text-brand-orange-contrast max-[375px]:px-2">{columns[2]}</div>
        </div>
        {/* the right half is tinted all the way down, so the Meinautoverkauf column reads as one */}
        <dl className="bg-[linear-gradient(to_right,transparent_50%,#fff7ed_50%)]">
          {rows.map((row, ri) => (
            <div key={row.label} className={ri < rows.length - 1 ? 'border-b border-slate-100' : ''}>
              <dt className="px-4 pt-3 text-xs font-bold uppercase tracking-wider text-slate-500">{row.label}</dt>
              <dd className="grid grid-cols-2">
                <span className="px-4 pb-3 pt-1 text-[15px] font-medium leading-snug text-slate-600">
                  {row.values[other]}
                </span>
                <span className="px-4 pb-3 pt-1 text-[15px] font-semibold leading-snug text-brand-dark">
                  <span className="sr-only">{columns[2]}: </span>
                  {row.values[2]}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
