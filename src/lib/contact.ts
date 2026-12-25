/** Used in canonical links, share images and the sitemap. No slash at the end. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.velolinemd.com").replace(
  /\/+$/,
  "",
);
export const SITE_NAME = "Veloline MD";

/** The one place to change how people reach the practice. */
export const CONTACT = {
  phone: { label: "(804) 294-1966", href: "tel:+18042941966", confirmed: true },
  email: "info@velolinemd.com",
  /** Leave empty to hide every "Client login" link. */
  clientLoginUrl: "",
  address: {
    street: "8587 Cold Harbor Loop",
    city: "Manassas",
    state: "VA",
    zip: "20111-2178",
  },
};

type SocialName = "LinkedIn" | "Facebook" | "Instagram" | "X";

/** Add a profile here and its link appears in the footer and on the contact page. */
export const SOCIAL: { name: SocialName; href: string }[] = [];
