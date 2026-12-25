export function CodeChips({ codes }: { codes: { code: string; units?: number; note?: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2" data-codes="">
      {codes.map((code) => (
        <li
          className="inline-flex items-baseline gap-2 rounded-control bg-ink px-3.5 py-2 font-display text-[1.25rem] font-bold tabular-nums text-white"
          key={code.code}
        >
          {code.code}
          {code.units !== undefined && code.units > 1 && (
            <span className="text-[0.875rem] font-semibold text-white/70">× {code.units}</span>
          )}
          {code.note && (
            <span className="font-sans text-[0.8125rem] font-medium text-white/70">
              {code.note}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
