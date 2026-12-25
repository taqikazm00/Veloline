import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { PostGrid } from "@/components/blog/PostGrid";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CtaBand } from "@/components/ui/CtaBand";
import { pageMetadata } from "@/lib/metadata";
import { categories, posts } from "@/lib/posts";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map(({ slug }) => ({ category: slug }));

const load = async (params: Props["params"]) => {
  const { category } = await params;
  return categories.find((entry) => entry.slug === category)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = await load(params);
  return pageMetadata({
    title: topic.seoTitle,
    description: topic.description,
    path: `/blog/category/${topic.slug}/`,
    ogUrl: false,
  });
}

export default async function CategoryPage({ params }: Props) {
  const topic = await load(params);
  return (
    <>
      <div className="band-hero">
        <section className="mx-auto max-w-[72rem] px-5 md:px-8 pb-12 pt-8 lg:pt-10">
          <Breadcrumbs
            path={`/blog/category/${topic.slug}/`}
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog/" },
              { label: topic.name },
            ]}
          />
          <div className="mt-8 max-w-2xl">
            <p className="label-section">Blog topic</p>
            <h1 className="text-h1 mt-3">{topic.name}</h1>
            <p className="text-lead measure mt-6 text-muted">{topic.intro}</p>
            {topic.link && (
              <Link
                href={topic.link.href}
                className="mt-6 inline-flex items-center gap-2 font-medium text-brand hover:text-link-hover"
              >
                <span className="underline decoration-brand/30 underline-offset-4">
                  {topic.link.label}
                </span>
                <ArrowRightIcon size={18} weight="bold" aria-hidden="true" />
              </Link>
            )}
          </div>
        </section>
      </div>
      <section aria-label="Posts" className="mx-auto max-w-[72rem] px-5 md:px-8 pb-20 md:pb-28">
        <PostGrid posts={posts.filter((post) => post.category.slug === topic.slug)} />
      </section>
      <CtaBand title={topic.cta} />
    </>
  );
}
