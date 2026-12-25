import type { ComponentType } from "react";
import { categories } from "@/content/categories";
import { posts } from "@/content/post-index";

export { categories, posts };

/** What the blog list, covers and menus need. Kept in src/content/post-index.ts. */
export type PostSummary = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  category: { slug: string; name: string };
  coverLine?: string;
  coverIcon?: string;
  /** The service or specialty page the article leads to. */
  upTo: string | null;
};

/** What the article page itself needs. Kept beside each article's text. */
export type PostDetail = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  publishedAt: string;
  modifiedAt: string;
  showUpdated: boolean;
  ogTitle?: string;
  ogDescription?: string;
  schemaHeadline?: string;
  schemaDescription?: string;
  related?: { label: string; title: string; text: string; href: string };
  faqs?: { q: string; a: string }[];
};

export function getPost(slug: string): PostSummary {
  const post = posts.find((entry) => entry.slug === slug);
  if (!post) throw new Error(`No post called "${slug}" in src/content/post-index.ts`);
  return post;
}

export async function loadPost(slug: string): Promise<{ post: PostDetail; Body: ComponentType }> {
  const file = await import(`@/content/posts/${slug}.tsx`);
  return { post: file.post, Body: file.default };
}
