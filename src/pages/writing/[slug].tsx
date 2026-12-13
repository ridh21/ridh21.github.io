import type { GetStaticPaths, GetStaticProps } from "next";
import { ArticlePage, type ArticleProps } from "@/components/article-page";
import { loadHtml } from "@/lib/load-html";
import { writing } from "@/content/posts";

// Plain HTML: no Next.js client runtime on this page. (Next reads this flag at render
// time; its PageConfig type just does not list it.)
export const config = { unstable_runtimeJS: false } as {};

export const getStaticPaths: GetStaticPaths = () => ({
  paths: writing.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<ArticleProps, { slug: string }> = async ({ params }) => {
  const post = writing.find((p) => p.slug === params!.slug)!;
  return { props: { post, html: await loadHtml(`writing/${post.slug}`) } };
};

export default ArticlePage;
