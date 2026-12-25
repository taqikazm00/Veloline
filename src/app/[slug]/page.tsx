import type { Metadata } from "next";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { pageMetadata } from "@/lib/metadata";
import { loadPost, posts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

// Every article is built ahead of time; any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await loadPost(slug);
  return pageMetadata({
    title: post.seoTitle,
    description: post.description,
    ogTitle: post.ogTitle,
    ogDescription: post.ogDescription,
    path: `/${slug}/`,
    article: post,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const { post, Body } = await loadPost(slug);
  return (
    <ArticleLayout post={post}>
      <Body />
    </ArticleLayout>
  );
}
