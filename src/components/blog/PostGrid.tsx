import Link from "next/link";
import { PostCover } from "@/components/blog/PostCover";
import { formatDate, toIsoDate } from "@/lib/post-dates";
import type { PostSummary } from "@/lib/posts";

export function PostGrid({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li className="group relative flex flex-col" key={post.slug}>
          <PostCover
            post={post}
            className="shadow-soft transition-[transform,box-shadow] duration-200 ease-soft group-hover:-translate-y-1 group-hover:shadow-lift"
          />
          {post.category && <p className="label-section mt-5">{post.category.name}</p>}
          <h3 className={`text-h3 ${post.category ? "mt-2" : "mt-5"}`}>
            <Link
              href={post.href}
              className="after:absolute after:inset-0 group-hover:text-link-hover"
            >
              {post.title}
            </Link>
          </h3>
          {post.excerpt && (
            <p className="mt-2 line-clamp-3 text-[0.9375rem] text-muted">{post.excerpt}</p>
          )}
          <p className="mt-auto pt-3 text-[0.875rem] text-muted">
            <time dateTime={toIsoDate(post.publishedAt)}>{formatDate(post.publishedAt)}</time>
          </p>
        </li>
      ))}
    </ul>
  );
}
