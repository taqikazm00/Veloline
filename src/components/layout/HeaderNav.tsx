"use client";

import {
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type Icon,
  ArrowRightIcon,
  ArrowsCounterClockwiseIcon,
  CalculatorIcon,
  CaretDownIcon,
  ChartLineUpIcon,
  ChatCircleTextIcon,
  ClipboardTextIcon,
  CodeIcon,
  FileMagnifyingGlassIcon,
  HourglassHighIcon,
  IdentificationCardIcon,
  NewspaperIcon,
  PaperPlaneTiltIcon,
  PhoneIcon,
  QuestionIcon,
  ReceiptIcon,
  SealCheckIcon,
  SignInIcon,
} from "@phosphor-icons/react";
import { PostCover } from "@/components/blog/PostCover";

/** Decorative in the menu, so both are shown with an empty alt text. */
const PANEL_IMAGES = {
  services: {
    src: "/images/medical-billing/medical-billing-revenue-cycle-process.webp",
    width: 1600,
    height: 1195,
  },
  specialties: {
    src: "/images/medical-billing/medical-billing-by-specialty.webp",
    width: 1600,
    height: 1195,
  },
};
const SERVICE_ICONS: Record<string, Icon> = {
  eligibility: IdentificationCardIcon,
  coding: CodeIcon,
  claims: PaperPlaneTiltIcon,
  denials: ArrowsCounterClockwiseIcon,
  ar: HourglassHighIcon,
  payments: ReceiptIcon,
  credentialing: SealCheckIcon,
  audit: FileMagnifyingGlassIcon,
  reporting: ChartLineUpIcon,
};
const RESOURCE_ICONS: Record<string, Icon> = {
  "/blog/": NewspaperIcon,
  "/faq/": QuestionIcon,
  "/home-care-documentation-checklist/": ClipboardTextIcon,
};
type HeaderData = (typeof import("@/lib/navigation"))["headerData"];
type NavService = HeaderData["services"][number];
type NavLink = { href: string; label: string };
const navItemClass =
  "nav-item relative inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[0.9375rem] xl:px-3.5 font-medium text-ink transition-colors duration-150 hover:bg-surface hover:text-link-hover aria-expanded:bg-surface aria-expanded:text-brand-strong";
function ServiceLink({ service, index }: { service: NavService; index?: number }) {
  const _Component = SERVICE_ICONS[service.icon];
  return (
    <li>
      <Link
        href={service.href}
        className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-surface"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal-wash text-teal-strong transition-colors group-hover:bg-teal-strong group-hover:text-white">
          <_Component aria-hidden="true" size={21} weight="duotone" />
        </span>
        <span className="min-w-0">
          <span className="flex items-baseline gap-2 font-semibold text-ink group-hover:text-link-hover">
            {index !== undefined && (
              <span className="text-[0.75rem] font-bold tabular-nums text-muted">
                {String(index).padStart(2, "0")}
              </span>
            )}
            {service.name}
          </span>
          <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted">
            {service.summary}
          </span>
        </span>
      </Link>
    </li>
  );
}
function PromoCard({
  art = false,
  title,
  body,
  action,
  link,
}: {
  art?: boolean;
  title: string;
  body: string;
  action: NavLink;
  link?: NavLink;
}) {
  return (
    <div className="band-navy flex flex-col justify-between gap-6 p-6">
      <div>
        {art ? (
          <Image
            src={PANEL_IMAGES.services.src}
            alt=""
            width={PANEL_IMAGES.services.width}
            height={PANEL_IMAGES.services.height}
            sizes="15rem"
            className="mb-5 h-auto w-full rounded-2xl"
          />
        ) : (
          <ChatCircleTextIcon aria-hidden="true" size={28} weight="duotone" className="text-teal" />
        )}
        <p className="mt-3 font-display text-[1.25rem] font-bold leading-snug text-white">
          {title}
        </p>
        <p className="mt-2 text-[0.9375rem] text-white/75">{body}</p>
      </div>
      <div className="grid gap-3">
        <Link
          href={action.href}
          className="btn inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-paper px-5 font-semibold text-ink hover:bg-white"
        >
          {action.label}
          <ArrowRightIcon aria-hidden="true" size={16} weight="bold" className="btn-arrow" />
        </Link>
        {link && (
          <Link
            href={link.href}
            className="inline-flex items-center justify-center gap-1.5 text-[0.9375rem] font-semibold text-teal hover:text-white"
          >
            {link.label}
            <ArrowRightIcon aria-hidden="true" size={15} weight="bold" />
          </Link>
        )}
      </div>
    </div>
  );
}
function MobileGroup({
  title,
  icon,
  columns = false,
  children,
}: {
  title: string;
  icon: ReactNode;
  columns?: boolean;
  children: ReactNode;
}) {
  return (
    <details className="mobile-group group border-b border-line/70">
      <summary className="flex min-h-15 cursor-pointer list-none items-center gap-3 py-4 font-display text-[1.25rem] font-bold text-ink [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="grid size-9 place-items-center rounded-xl bg-teal-wash text-teal-strong"
        >
          {icon}
        </span>
        {title}
        <CaretDownIcon
          aria-hidden="true"
          size={18}
          weight="bold"
          className="ml-auto text-muted transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <ul className={`grid pb-3 ${columns ? "grid-cols-2" : ""}`}>{children}</ul>
    </details>
  );
}
export function HeaderNav({ data }: { data: HeaderData }) {
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const menuButton = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHoverAt = useRef(0);
  const pathname = usePathname();
  const id = useId();
  const section = pathname.startsWith("/services")
    ? "services"
    : pathname.startsWith("/specialties")
      ? "specialties"
      : pathname.startsWith("/blog") ||
          pathname.startsWith("/faq") ||
          pathname.startsWith("/denial-cost") ||
          pathname.startsWith("/home-care-documentation-checklist")
        ? "resources"
        : pathname.startsWith("/why-veloline")
          ? "why"
          : pathname.startsWith("/about")
            ? "about"
            : null;
  const closePanels = useCallback((e: boolean) => {
    setOpenPanel((a) => {
      if (a && e) {
        triggers.current[a]?.focus();
      }
      return null;
    });
  }, []);
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenPanel(null);
    setMobileOpen(false);
  }
  useEffect(() => {
    if (!openPanel && !mobileOpen) {
      return;
    }
    const e = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileOpen) {
          setMobileOpen(false);
          menuButton.current?.focus();
        } else {
          closePanels(true);
        }
      }
    };
    const a = (e: globalThis.PointerEvent) => {
      if (openPanel && root.current && !root.current.contains(e.target as Node)) {
        closePanels(false);
      }
    };
    document.addEventListener("keydown", e);
    document.addEventListener("pointerdown", a);
    return () => {
      document.removeEventListener("keydown", e);
      document.removeEventListener("pointerdown", a);
    };
  }, [openPanel, mobileOpen, closePanels]);
  useEffect(() => {
    if (!openPanel) {
      return;
    }
    const e = window.scrollY;
    const a = () => {
      if (Math.abs(window.scrollY - e) > 48) {
        closePanels(false);
      }
    };
    window.addEventListener("scroll", a, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", a);
  }, [openPanel, closePanels]);
  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const e = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = e;
    };
  }, [mobileOpen]);
  useEffect(() => {
    const e = root.current?.closest("header");
    if (!e) {
      return;
    }
    const a = () => e.toggleAttribute("data-scrolled", window.scrollY > 8);
    a();
    window.addEventListener("scroll", a, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", a);
  }, []);
  const clearHover = () => {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current);
    }
    hoverTimer.current = null;
  };
  const scheduleOpen = (e: string | null, a: number) => {
    clearHover();
    hoverTimer.current = setTimeout(() => {
      hoverTimer.current = null;
      if (e) {
        openedByHoverAt.current = Date.now();
      }
      setOpenPanel(e);
    }, a);
  };
  const keepOpen = {
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === "mouse" && openPanel) {
        clearHover();
      }
    },
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType === "mouse" && openPanel) {
        scheduleOpen(null, 250);
      }
    },
  };
  const renderTrigger = (e: string, t: string) => (
    <button
      ref={(node) => {
        triggers.current[e] = node;
      }}
      type="button"
      className={navItemClass}
      data-current={section === e ? "" : undefined}
      aria-expanded={openPanel === e}
      aria-controls={`${id}-${e}`}
      onClick={() => {
        clearHover();
        if (openPanel !== e || !(Date.now() - openedByHoverAt.current < 700)) {
          openedByHoverAt.current = 0;
          setOpenPanel((a) => (a === e ? null : e));
        }
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          scheduleOpen(e, openPanel ? 0 : 200);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !openPanel) {
          clearHover();
        }
      }}
    >
      {t}
      <CaretDownIcon
        aria-hidden="true"
        size={13}
        weight="bold"
        className={`transition-transform duration-200 ${openPanel === e ? "rotate-180" : ""}`}
      />
    </button>
  );
  const renderPanel = (e: string, t: ReactNode) => (
    <div
      id={`${id}-${e}`}
      data-open={openPanel === e ? "" : undefined}
      inert={openPanel !== e}
      className="nav-panel absolute inset-x-0 top-full max-lg:hidden"
    >
      <div className="nav-panel-body mx-auto max-w-[72rem] px-5 pt-2 md:px-8" {...keepOpen}>
        <div className="overflow-hidden rounded-[22px] border border-line/80 bg-paper shadow-[0_24px_60px_-12px_rgb(14_47_43/0.25)]">
          {t}
        </div>
      </div>
    </div>
  );
  const coreServices = data.services.filter((service) => service.core);
  const supportServices = data.services.filter((service) => !service.core);
  return (
    <div ref={root} className="flex flex-1 items-center">
      <nav
        aria-label="Main"
        className="ml-4 hidden items-center gap-0.5 lg:flex xl:ml-6"
        {...keepOpen}
      >
        {renderTrigger("services", "Services")}
        {renderTrigger("specialties", "Specialties")}
        <Link
          href="/why-veloline/"
          className={navItemClass}
          data-current={section === "why" ? "" : undefined}
          onPointerEnter={() => openPanel && scheduleOpen(null, 120)}
        >
          Why Veloline MD
        </Link>
        {renderTrigger("resources", "Resources")}
        <Link
          href="/about/"
          className={navItemClass}
          data-current={section === "about" ? "" : undefined}
          onPointerEnter={() => openPanel && scheduleOpen(null, 120)}
        >
          About
        </Link>
      </nav>
      <div className="ml-auto flex items-center gap-1.5 max-[339px]:gap-1 sm:gap-2.5">
        {data.phone && (
          <a
            href={data.phone.href}
            className="hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-surface hover:text-link-hover 2xl:inline-flex"
          >
            <PhoneIcon aria-hidden="true" size={18} weight="duotone" className="text-teal-strong" />
            <span className={data.phone.confirmed ? "" : "unconfirmed"}>{data.phone.label}</span>
          </a>
        )}
        {data.clientLoginUrl && (
          <a
            href={data.clientLoginUrl}
            className="hidden h-10 items-center whitespace-nowrap rounded-full px-3 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-surface hover:text-link-hover lg:inline-flex"
          >
            Client login
          </a>
        )}
        <Link
          href={data.audit.href}
          className={`btn btn-sweep btn-cta inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-cta px-4 text-[0.9375rem] font-semibold text-white shadow-soft hover:bg-cta-strong hover:shadow-lift sm:px-5 ${mobileOpen ? "max-lg:invisible" : ""}`}
        >
          {data.audit.label}
          <ArrowRightIcon
            aria-hidden="true"
            size={16}
            weight="bold"
            className="btn-arrow max-sm:hidden"
          />
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="menu-button grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-surface lg:hidden"
          data-open={mobileOpen ? "" : undefined}
          aria-expanded={mobileOpen}
          aria-controls={`${id}-mobile`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((e) => !e)}
        >
          <span aria-hidden="true" className="menu-bars">
            <span />
            <span />
          </span>
        </button>
      </div>
      {renderPanel(
        "services",
        <div className="grid grid-cols-[1.25fr_1fr_17rem]">
          <div className="p-6">
            <p className="label-section px-3">The revenue cycle</p>
            <ul className="mt-3 grid gap-0.5">
              {coreServices.map((coreService, index) => (
                <ServiceLink service={coreService} index={index + 1} key={coreService.href} />
              ))}
            </ul>
          </div>
          <div className="border-l border-line/70 p-6">
            <p className="label-section px-3">Alongside every stage</p>
            <ul className="mt-3 grid gap-0.5">
              {supportServices.map((supportService) => (
                <ServiceLink service={supportService} key={supportService.href} />
              ))}
            </ul>
          </div>
          <PromoCard
            art
            title="Not sure where revenue is slipping?"
            body="Start with a free consultation. No patient information, no commitment."
            action={data.audit}
            link={{
              href: "/services/",
              label: "How the revenue cycle works",
            }}
          />
        </div>,
      )}
      {renderPanel(
        "specialties",
        <div className="grid grid-cols-[1fr_19rem]">
          <div className="p-6">
            <p className="label-section px-3">Billing by specialty</p>
            <ul className="mt-3 grid grid-cols-3 gap-x-2 gap-y-0.5">
              {data.specialties.map((specialty) => (
                <li key={specialty.href}>
                  <Link
                    href={specialty.href}
                    className="group flex items-center gap-2.5 rounded-xl px-3 py-2.5 font-medium text-ink transition-colors hover:bg-surface hover:text-link-hover"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-teal transition-transform group-hover:scale-150"
                    />
                    {specialty.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/specialties/" className="group flex flex-col gap-4 bg-teal-wash p-6">
            <Image
              src={PANEL_IMAGES.specialties.src}
              alt=""
              width={PANEL_IMAGES.specialties.width}
              height={PANEL_IMAGES.specialties.height}
              sizes="17rem"
              className="h-auto w-full rounded-2xl transition-transform duration-300 ease-soft group-hover:scale-[1.02]"
            />
            <span>
              <span className="block font-display text-[1.125rem] font-bold text-ink">
                Billing built around your practice
              </span>
              <span className="mt-1 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand group-hover:text-link-hover">
                All {data.specialties.length} specialties
                <ArrowRightIcon
                  aria-hidden="true"
                  size={15}
                  weight="bold"
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </span>
          </Link>
        </div>,
      )}
      {renderPanel(
        "resources",
        <div className="grid grid-cols-[1fr_19rem_17rem]">
          <ul className="grid content-start gap-1 p-6">
            {data.resources.map((resource) => {
              const _Component3 = RESOURCE_ICONS[resource.href] ?? CalculatorIcon;
              return (
                <li key={resource.href}>
                  <Link
                    href={resource.href}
                    className="group flex gap-3.5 rounded-xl p-3 transition-colors hover:bg-surface"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-wash text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <_Component3 aria-hidden="true" size={21} weight="duotone" />
                    </span>
                    <span>
                      <span className="block font-semibold text-ink group-hover:text-link-hover">
                        {resource.label}
                      </span>
                      <span className="mt-0.5 block text-[0.875rem] leading-snug text-muted">
                        {resource.description}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {data.latestPost ? (
            <Link
              href={data.latestPost.href}
              className="group flex flex-col gap-3 bg-indigo-wash p-6"
            >
              <span className="label-section">Newest guide</span>
              <PostCover
                post={data.latestPost}
                className="transition-transform duration-300 ease-soft group-hover:scale-[1.02]"
              />
              <span className="font-display text-[1rem] font-bold leading-snug text-ink group-hover:text-link-hover">
                {data.latestPost.title}
              </span>
            </Link>
          ) : (
            <div className="bg-indigo-wash" />
          )}
          <PromoCard
            title="Questions before you choose?"
            body="Ask them in a free consultation, or read the answers first."
            action={data.audit}
            link={{
              href: "/faq/",
              label: "Read the FAQ",
            }}
          />
        </div>,
      )}
      <div
        id={`${id}-mobile`}
        data-open={mobileOpen ? "" : undefined}
        inert={!mobileOpen}
        className="mobile-sheet fixed inset-x-0 bottom-0 top-[68px] z-40 flex flex-col bg-paper lg:hidden"
      >
        <nav aria-label="Main" className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-2">
          <MobileGroup title="Services" icon={<PaperPlaneTiltIcon size={20} weight="duotone" />}>
            {data.services.map((service) => {
              const _Component5 = SERVICE_ICONS[service.icon];
              return (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium text-ink active:bg-surface"
                  >
                    <_Component5
                      aria-hidden="true"
                      size={20}
                      weight="duotone"
                      className="shrink-0 text-teal-strong"
                    />
                    {service.name}
                  </Link>
                </li>
              );
            })}
            <li className="col-span-full">
              <Link
                href="/services/"
                className="flex items-center gap-1.5 px-3 py-3 font-semibold text-brand"
              >
                How the revenue cycle works{" "}
                <ArrowRightIcon aria-hidden="true" size={15} weight="bold" />
              </Link>
            </li>
          </MobileGroup>
          <MobileGroup
            title="Specialties"
            icon={<SealCheckIcon size={20} weight="duotone" />}
            columns
          >
            {data.specialties.map((specialty) => (
              <li key={specialty.href}>
                <Link
                  href={specialty.href}
                  className="block rounded-xl px-3 py-3 font-medium text-ink active:bg-surface"
                >
                  {specialty.name}
                </Link>
              </li>
            ))}
          </MobileGroup>
          <MobileGroup title="Resources" icon={<NewspaperIcon size={20} weight="duotone" />}>
            {data.resources.map((resource) => (
              <li key={resource.href}>
                <Link href={resource.href} className="block rounded-xl px-3 py-3 active:bg-surface">
                  <span className="block font-medium text-ink">{resource.label}</span>
                  <span className="block text-[0.875rem] text-muted">{resource.description}</span>
                </Link>
              </li>
            ))}
          </MobileGroup>
          <ul className="mt-2 grid">
            {[
              {
                href: "/why-veloline/",
                label: "Why Veloline MD",
              },
              {
                href: "/about/",
                label: "About",
              },
              {
                href: "/contact/",
                label: "Contact",
              },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between border-b border-line/70 py-4 font-display text-[1.25rem] font-bold text-ink active:text-brand"
                >
                  {item.label}
                  <ArrowRightIcon
                    aria-hidden="true"
                    size={18}
                    weight="bold"
                    className="text-muted"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-3 border-t border-line bg-surface/80 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
          <Link
            href={data.audit.href}
            className="btn btn-cta flex min-h-13 items-center justify-center gap-2 rounded-full bg-cta px-5 text-[1.0625rem] font-semibold text-white shadow-soft"
          >
            {data.audit.label}
            <ArrowRightIcon aria-hidden="true" size={18} weight="bold" className="btn-arrow" />
          </Link>
          <div className="flex items-center justify-between gap-3 text-[0.9375rem] font-semibold">
            {data.clientLoginUrl && (
              <a
                href={data.clientLoginUrl}
                className="inline-flex min-h-11 items-center gap-2 text-ink"
              >
                <SignInIcon
                  aria-hidden="true"
                  size={18}
                  weight="duotone"
                  className="text-teal-strong"
                />
                Client login
              </a>
            )}
            {data.phone && (
              <a
                href={data.phone.href}
                className="inline-flex min-h-11 items-center gap-2 text-ink"
              >
                <PhoneIcon
                  aria-hidden="true"
                  size={18}
                  weight="duotone"
                  className="text-teal-strong"
                />
                <span className={data.phone.confirmed ? "" : "unconfirmed"}>
                  {data.phone.label}
                </span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
