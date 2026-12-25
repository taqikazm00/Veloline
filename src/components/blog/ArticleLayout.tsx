import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { PostCover } from "@/components/blog/PostCover";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { formatDate, toIsoDate } from "@/lib/post-dates";
import { getPost, type PostDetail } from "@/lib/posts";
import { articleSchema, faqSchema } from "@/lib/schema";

export function ArticleLayout({ post, children }: { post: PostDetail; children: ReactNode }) {
  const summary = getPost(post.slug);
  const { category } = summary;
  return (
    <article>
      <header className="mx-auto max-w-[72rem] px-5 md:px-8 pb-10 pt-8 lg:pt-10">
        <Breadcrumbs
          path={`/${post.slug}/`}
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog/" },
            { label: post.title },
          ]}
        />
        <div className="mt-8 max-w-[52rem]">
          <Link
            href={`/blog/category/${category.slug}/`}
            className="label-section hover:text-link-hover"
          >
            {category.name}
          </Link>
          <h1 className="text-h1 mt-3">{post.title}</h1>
          <p className="mt-5 text-[0.9375rem] text-muted">
            <time dateTime={toIsoDate(post.publishedAt)}>{formatDate(post.publishedAt)}</time>
            {post.showUpdated && (
              <span>
                {" · Updated "}
                <time dateTime={toIsoDate(post.modifiedAt)}>{formatDate(post.modifiedAt)}</time>
              </span>
            )}
          </p>
        </div>
        <PostCover post={summary} labelled className="mt-10 max-h-[30rem] shadow-soft" />
      </header>
      <div className="mx-auto max-w-[72rem] px-5 md:px-8 pb-20 md:pb-28">
        <div className="post-body">{children}</div>
        {post.related && (
          <aside aria-label="Related" className="mt-16 max-w-[44rem]">
            <Link
              href={post.related.href}
              className="group block rounded-panel border border-line bg-surface p-6 transition-[border-color,transform] duration-150 ease-soft hover:-translate-y-0.5 hover:border-brand md:p-8"
            >
              <span className="label-section">{post.related.label}</span>
              <span className="mt-2 flex items-center gap-2 font-display text-[1.375rem] font-bold text-ink group-hover:text-link-hover">
                {post.related.title}
                <ArrowRightIcon size={20} weight="bold" aria-hidden="true" className="shrink-0" />
              </span>
              <span className="mt-2 block text-muted">{post.related.text}</span>
            </Link>
          </aside>
        )}
      </div>
      <CtaBand title="Find out where your billing stands." />
      <JsonLd
        data={articleSchema({
          ...post,
          title: post.schemaHeadline ?? post.title,
          description: post.schemaDescription ?? post.description,
        })}
      />
      {post.faqs && <JsonLd data={faqSchema(post.faqs)} />}
    </article>
  );
}
