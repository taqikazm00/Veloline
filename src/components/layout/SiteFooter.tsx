import type { ReactNode } from "react";
import Link from "next/link";
import {
  EnvelopeSimpleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  PhoneIcon,
  XLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/layout/Logo";
import { CONTACT, SITE_NAME, SOCIAL } from "@/lib/contact";
import { companyLinks, services, specialties } from "@/lib/navigation";

const socialIcons = {
  LinkedIn: LinkedinLogoIcon,
  Facebook: FacebookLogoIcon,
  Instagram: InstagramLogoIcon,
  X: XLogoIcon,
};

const contactIcon = {
  size: 20,
  weight: "duotone",
  "aria-hidden": "true",
  className: "mt-0.5 shrink-0 text-teal-strong",
} as const;

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="inline-block py-1 text-muted transition-colors duration-150 hover:text-link-hover"
      >
        {children}
      </Link>
    </li>
  );
}

function FooterColumn({
  title,
  links,
  className = "",
}: {
  title: string;
  links: { href: string; label: string }[];
  className?: string;
}) {
  return (
    <div>
      <h2 className="font-display text-[0.9375rem] font-bold text-ink">{title}</h2>
      <ul className={`mt-4 grid gap-1 text-[0.9375rem] ${className}`}>
        {links.map((link) => (
          <FooterLink key={link.href} href={link.href}>
            {link.label}
          </FooterLink>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const { address, email, phone } = CONTACT;
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[72rem] gap-12 px-5 py-16 md:px-8 lg:grid-cols-[1fr_2.3fr]">
        <div className="max-w-sm">
          <Logo className="h-10 w-auto" />
          <p className="mt-5 text-muted">
            Medical billing and revenue cycle management for US practices. A US company with a
            dedicated billing team.
          </p>
          <ul className="mt-6 grid gap-3 text-[0.9375rem]">
            <li className="flex gap-2.5">
              <MapPinIcon {...contactIcon} />
              <address className="not-italic text-text">
                {address.street}
                <br />
                {address.city}, {address.state} {address.zip}
              </address>
            </li>
            <li className="flex gap-2.5">
              <PhoneIcon {...contactIcon} />
              <a href={phone.href} className="text-text hover:text-link-hover">
                {phone.label}
              </a>
            </li>
            <li className="flex gap-2.5">
              <EnvelopeSimpleIcon {...contactIcon} />
              <a href={`mailto:${email}`} className="text-text hover:text-link-hover">
                {email}
              </a>
            </li>
          </ul>
          {SOCIAL.length > 0 && (
            <ul className="mt-6 flex gap-2" aria-label={`${SITE_NAME} on social media`}>
              {SOCIAL.map(({ name, href }) => {
                const Icon = socialIcons[name];
                return (
                  <li key={name}>
                    <a
                      href={href}
                      rel="noopener"
                      target="_blank"
                      className="grid size-10 place-items-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-brand hover:text-link-hover"
                    >
                      <Icon size={18} weight="fill" aria-hidden="true" />
                      <span className="sr-only">{name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <div className="grid gap-10 sm:grid-cols-[1fr_1.9fr_0.8fr]">
          <FooterColumn
            title="Services"
            links={services.map(({ href, name }) => ({ href, label: name }))}
          />
          <FooterColumn
            title="Specialties"
            className="grid-cols-2 gap-x-6"
            links={specialties.map(({ href, name }) => ({ href, label: name }))}
          />
          <FooterColumn title="Company" links={companyLinks} />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[72rem] flex-col gap-3 px-5 py-6 text-[0.875rem] text-muted sm:flex-row sm:items-center sm:justify-between md:px-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
            <p>
              © {new Date().getFullYear()} {SITE_NAME}
            </p>
            <p data-credit>
              Website by{" "}
              <a
                href="https://gravixar.com"
                className="text-text underline decoration-line underline-offset-4 transition-colors duration-150 hover:text-link-hover hover:decoration-brand"
              >
                Gravixar
              </a>
            </p>
          </div>
          <ul className="flex gap-6">
            <FooterLink href="/privacy-policy/">Privacy policy</FooterLink>
            <FooterLink href="/terms/">Terms</FooterLink>
          </ul>
        </div>
      </div>
    </footer>
  );
}
