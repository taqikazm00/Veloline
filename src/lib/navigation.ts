import { posts } from "@/content/post-index";
import { CONTACT } from "@/lib/contact";
import {
  AUDIT_PATH,
  CHECKLIST_PATH,
  CTA_LABEL,
  SERVICES,
  SPECIALTIES,
  servicePath,
  specialtyPath,
} from "@/lib/site";

export const services = SERVICES.map(({ slug, name, summary, icon, stage }) => ({
  href: servicePath(slug),
  name,
  summary,
  icon,
  core: Boolean(stage),
}));

export const specialties = SPECIALTIES.map(({ slug, name }) => ({
  href: specialtyPath(slug),
  name,
})).sort((a, b) => a.name.localeCompare(b.name));

export const resources = [
  {
    label: "Blog",
    href: "/blog/",
    description: "Guides to billing, coding and denials, for practice owners",
  },
  { label: "FAQ", href: "/faq/", description: "Every question on the site, in one place" },
  {
    label: "Denial cost calculator",
    href: "/denial-cost-calculator/",
    description: "What denials cost your practice in a year",
  },
  {
    label: "Home care checklist",
    href: CHECKLIST_PATH,
    description: "A free documentation and enrollment checklist for agencies",
  },
];

const { href, title, coverLine, coverIcon, category } = posts[0];

export const headerData = {
  services,
  specialties,
  resources,
  latestPost: { href, title, coverLine, coverIcon, category },
  phone: CONTACT.phone,
  clientLoginUrl: CONTACT.clientLoginUrl,
  audit: { href: AUDIT_PATH, label: CTA_LABEL },
};

export const companyLinks = [
  { label: "About", href: "/about/" },
  { label: "Why Veloline MD", href: "/why-veloline/" },
  { label: "Contact", href: "/contact/" },
  { label: "Blog", href: "/blog/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Denial cost calculator", href: "/denial-cost-calculator/" },
  { label: "Home care checklist", href: CHECKLIST_PATH },
];
