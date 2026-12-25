import type { MetadataRoute } from "next";
import { articleDates, lastChanged, pages } from "@/content/sitemap";
import { SITE_URL } from "@/lib/contact";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...Object.entries({ ...lastChanged, ...articleDates }).map(([path, lastModified]) => ({
      url: `${SITE_URL}${path}`,
      lastModified,
    })),
  ];
}
