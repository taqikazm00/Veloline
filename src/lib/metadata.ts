import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/contact";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  /** Pages that leave og:url out. */
  ogUrl?: boolean;
  robots?: string;
  article?: { slug: string; publishedAt: string; modifiedAt: string };
};

export function pageMetadata(page: PageMeta): Metadata {
  const title = page.ogTitle ?? page.title;
  const description = page.ogDescription ?? page.description;
  const image = page.article
    ? {
        url: `/og/posts/${page.article.slug}.png`,
        type: "image/png",
        width: 1200,
        height: 630,
        alt: "A Veloline MD guide",
      }
    : {
        url: "/og/veloline-md.png",
        width: 1200,
        height: 630,
        alt: "Veloline MD: medical billing that gets you paid",
      };
  const shared = {
    title,
    description,
    siteName: SITE_NAME,
    locale: "en_US",
    images: [image],
    ...(page.ogUrl === false ? {} : { url: page.path }),
  };
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    ...(page.robots ? { robots: page.robots } : {}),
    openGraph: page.article
      ? {
          ...shared,
          type: "article",
          publishedTime: page.article.publishedAt,
          modifiedTime: page.article.modifiedAt,
        }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
