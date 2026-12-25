import Link from "next/link";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";

/** The trail at the top of a page, with its structured data. The last item is the page itself. */
export function Breadcrumbs({ items, path }: { items: Crumb[]; path: string }) {
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-[0.875rem] text-muted">
          {items.map((item) => (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {item.href ? (
                <>
                  <Link href={item.href} className="hover:text-link-hover">
                    {item.label}
                  </Link>
                  <CaretRightIcon size={12} weight="bold" aria-hidden="true" />
                </>
              ) : (
                <span aria-current="page" className="text-text">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(items, path)} />
    </>
  );
}
