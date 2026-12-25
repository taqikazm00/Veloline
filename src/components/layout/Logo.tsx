import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/veloline-md-logo.svg";

export function Logo({ className }: { className: string }) {
  return (
    <Link href="/" aria-label="Veloline MD, home" className="inline-flex shrink-0 items-center">
      <Image src={logo} alt="Veloline MD" className={className} preload />
    </Link>
  );
}
