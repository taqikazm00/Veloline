import { PlusIcon } from "@phosphor-icons/react/dist/ssr";

type Question = { q: string; a: string };

export function FaqList({ items }: { items: Question[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 font-display text-[1.0625rem] font-semibold text-ink hover:text-link-hover [&::-webkit-details-marker]:hidden">
            {item.q}
            <PlusIcon
              size={20}
              weight="bold"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-teal-strong transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <div className="measure pb-5 pr-10 text-muted">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
