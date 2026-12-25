import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

const base =
  "btn inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-control pl-5 pr-4 font-semibold text-[0.975rem] min-h-12";

const variants = {
  /** The main call to action: draws the eye three times, then rests. */
  "primary-cta":
    "btn-sweep bg-cta text-white shadow-soft hover:bg-cta-strong hover:shadow-lift btn-cta",
  primary: "btn-sweep bg-cta text-white shadow-soft hover:bg-cta-strong hover:shadow-lift",
  secondary:
    "border-[1.5px] border-line bg-paper text-ink hover:border-brand hover:text-brand hover:shadow-soft",
  /** For navy bands. */
  light: "bg-paper text-ink hover:bg-white hover:shadow-lift btn-cta btn-cta-light",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary-cta", className = "" }: Props) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`.trim()}>
      {children}
      <ArrowRightIcon size={18} weight="bold" className="btn-arrow shrink-0" aria-hidden="true" />
    </Link>
  );
}
