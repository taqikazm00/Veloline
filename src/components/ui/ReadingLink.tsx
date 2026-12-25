import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

export function ReadingLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="group inline-flex items-start gap-2 font-medium text-brand hover:text-link-hover"
      >
        <ArrowRightIcon size={18} weight="bold" aria-hidden="true" className="mt-1 shrink-0" />
        <span className="underline decoration-brand/30 underline-offset-4 group-hover:decoration-brand">
          {children}
        </span>
      </Link>
    </li>
  );
}
