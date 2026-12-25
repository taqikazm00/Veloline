import { HeaderNav } from "@/components/layout/HeaderNav";
import { Logo } from "@/components/layout/Logo";
import { headerData } from "@/lib/navigation";

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-line/70 before:absolute before:inset-0 before:-z-10 before:bg-paper/80 before:backdrop-blur-xl before:backdrop-saturate-150 before:transition-[background-color,box-shadow] before:duration-300 before:content-['']">
      <div className="mx-auto flex h-[68px] max-w-[72rem] items-center px-5 md:px-8">
        <Logo className="h-auto w-[clamp(4.75rem,calc(100vw-16rem),10.75rem)]" />
        <HeaderNav data={headerData} />
      </div>
    </header>
  );
}
