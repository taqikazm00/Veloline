import type { ReactNode } from "react";
import Link from "next/link";

export function ChipLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="inline-flex min-h-10 items-center rounded-full border border-line bg-paper px-4 text-[0.9375rem] font-medium text-ink hover:border-brand hover:text-link-hover"
      >
        {children}
      </Link>
    </li>
  );
}
