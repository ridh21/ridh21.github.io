import type { Post } from "@/content/posts";
import { absoluteUrl, site } from "@/lib/site";
import { HtmlContent } from "./html-content";
import { JsonLd } from "./json-ld";
import { PageScript } from "./page-script";
import { Seo } from "./seo";
import { SiteFooter } from "./site-footer";

export type ArticleProps = { post: Post; html: string };

export function ArticlePage({ post, html }: ArticleProps) {
  const path = `/writing/${post.slug}`;
  const url = absoluteUrl(path);
  return (
    <>
      <Seo
        title={`${post.kicker} — ${post.title}`}
        description={post.description}
        path={path}
        ogImage={post.ogImage}
        ogImageAlt={post.ogImageAlt}
        type="article"
        publishedTime={post.date}
        modulePreloads={post.scriptDeps}
      />
      <HtmlContent html={html} />
      <div className="bg-page px-5 pb-12 sm:px-7 sm:pb-16">
        <div className="mx-auto max-w-[38rem]">
          <SiteFooter className="-mt-4" />
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          articleSection: post.kicker,
          description: post.description,
          datePublished: post.date,
          inLanguage: "en",
          url,
          mainEntityOfPage: url,
          image: absoluteUrl(post.ogImage),
          author: { "@type": "Person", "@id": `${absoluteUrl("/")}#person`, name: site.name, url: absoluteUrl("/") },
        }}
      />
      {post.script && <PageScript src={post.script} />}
    </>
  );
}
