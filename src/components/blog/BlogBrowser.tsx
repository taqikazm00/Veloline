"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { PostCover } from "@/components/blog/PostCover";
import { PostGrid } from "@/components/blog/PostGrid";
import { filterPosts } from "@/lib/filters";
import { formatDate, toIsoDate } from "@/lib/post-dates";
import type { PostSummary } from "@/lib/posts";

export function BlogBrowser({
  posts,
  categories,
}: {
  posts: PostSummary[];
  categories: { slug: string; name: string }[];
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const results = filterPosts(posts, query, category);
  const unfiltered = query.trim() === "" && category === "all";
  const featured = unfiltered ? results[0] : undefined;
  const rest = unfiltered ? results.slice(1) : results;
  const noun = posts.length === 1 ? "guide" : "guides";
  const usedCategories = categories.filter((entry) =>
    posts.some((post) => post.category?.slug === entry.slug),
  );
  return (
    <div data-tool="blog-browser">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <label htmlFor={`${id}-q`} className="relative block w-full md:max-w-sm">
          <span className="sr-only">Search the guides</span>
          <MagnifyingGlassIcon
            aria-hidden="true"
            size={20}
            weight="bold"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            id={`${id}-q`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search: CMS-1500, POS 11, A/R…"
            className="h-12 w-full rounded-control border-[1.5px] border-line bg-paper pl-11 pr-4 text-ink outline-none placeholder:text-muted focus:border-brand"
          />
        </label>
        {usedCategories.length > 0 && (
          <div role="group" aria-label="Topic" className="flex flex-wrap gap-1.5">
            {[
              {
                slug: "all",
                name: "All topics",
              },
              ...usedCategories,
            ].map((item) => (
              <button
                type="button"
                aria-pressed={category === item.slug}
                onClick={() => setCategory(item.slug)}
                className="tool-choice min-h-10 rounded-full border-[1.5px] border-transparent bg-surface px-3 text-[0.875rem] font-semibold text-ink hover:border-brand aria-pressed:bg-ink aria-pressed:text-white"
                key={item.slug}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="mt-5 text-[0.9375rem] text-muted" aria-live="polite" data-count="">
        {unfiltered ? `${posts.length} ${noun}` : `${results.length} of ${posts.length} ${noun}`}
        {results.length === 0 && ": nothing matches. Try fewer words, or another topic."}
      </p>
      {featured && (
        <article
          className="group relative mt-8 grid items-center gap-8 rounded-[24px] border border-line bg-paper p-5 shadow-soft md:grid-cols-[1.15fr_1fr] md:p-7"
          data-lead=""
        >
          <PostCover post={featured} />
          <div>
            <p className="label-section">
              Newest{featured.category ? ` · ${featured.category.name}` : ""}
            </p>
            <h2 className="text-h2 mt-3">
              <Link
                href={featured.href}
                className="after:absolute after:inset-0 group-hover:text-link-hover"
              >
                {featured.title}
              </Link>
            </h2>
            {featured.excerpt && <p className="mt-3 line-clamp-4 text-muted">{featured.excerpt}</p>}
            <p className="mt-4 text-[0.875rem] text-muted">
              <time dateTime={toIsoDate(featured.publishedAt)}>
                {formatDate(featured.publishedAt)}
              </time>
            </p>
          </div>
        </article>
      )}
      {rest.length > 0 && (
        <div className="mt-12">
          <PostGrid posts={rest} />
        </div>
      )}
    </div>
  );
}
