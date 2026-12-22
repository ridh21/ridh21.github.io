import { readFile } from "node:fs/promises";
import path from "node:path";
import type { GetStaticPaths, GetStaticProps } from "next";
import Seo from "@/components/Seo";
import ThemeToggle from "@/components/ThemeToggle";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { useEffect, useState } from "react";
import { profile, writing } from "../../content/profile";

type Article = {
  post: (typeof writing)[number];
  html: string;
  outline: { id: string; label: string }[];
};

export const getStaticPaths: GetStaticPaths = () => ({
  paths: writing.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Article, { slug: string }> = async ({ params }) => {
  const post = writing.find(entry => entry.slug === params?.slug);
  if (!post) return { notFound: true };
  const html = await readFile(path.join(process.cwd(), "src/content/writing", post.slug + ".html"), "utf8");
  const outline = Array.from(html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g),
    ([, id, label]) => ({ id, label }));
  return { props: { html, post, outline } };
};

function WritingTools() {
  return (
    <div className="flex items-center justify-between gap-2">
      <Button asChild variant="link" className="px-0 has-data-[icon=inline-start]:pl-0">
        <a href="/#writing"><ArrowLeft data-icon="inline-start" />All writing</a>
      </Button>
      <ThemeToggle />
    </div>
  );
}

function Outline({ outline }: Pick<Article, "outline">) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const headings = outline.map(({ id }) => document.getElementById(id));
    function update() {
      const current = headings.filter(heading => heading && heading.getBoundingClientRect().top <= 88);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive((atEnd ? headings : current).at(-1)?.id ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [outline]);

  return (
    <aside className="article-toc" aria-label="On this page">
      <WritingTools />
      <h2>On this page</h2>
      <ol>
        {outline.map(({ id, label }) => (
          <li key={id}><a href={"#" + id} aria-current={active === id ? "location" : undefined}>{label}</a></li>
        ))}
      </ol>
    </aside>
  );
}

export default function BlogPost({ post, html, outline }: Article) {
  return (
    <>
      <Seo path={`/writing/${post.slug}/`} type="BlogPosting"
        title={`${post.title} | ${post.kicker} | ${profile.name}`}
        description={post.description} published={post.isoDate} topic={post.kicker} />
      <main id="page-top" tabIndex={-1} className="reading">
        <Outline outline={outline} />
        <div className="story">
          <div className="mb-6 xl:hidden"><WritingTools /></div>
          <header className="byline">
            <p className="text-sm font-semibold text-primary">{post.kicker}</p>
            <h1>{post.title}</h1>
            <div className="article-meta">
              <a href="/#home" rel="author">{profile.name}</a>
              <time dateTime={post.isoDate}>{post.date}</time>
              <span>{post.readingTime}</span>
            </div>
          </header>
          <Collapsible className="mb-6 border-y xl:hidden">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="group h-11 w-full justify-between px-0 has-data-[icon=inline-end]:pr-0">
                On this page <ChevronDown data-icon="inline-end" className="group-aria-expanded:rotate-180" />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <ol className="flex flex-col gap-2 pb-4 text-sm">
                {outline.map(section => <li key={section.id}><a href={"#" + section.id}>{section.label}</a></li>)}
              </ol>
            </CollapsibleContent>
          </Collapsible>
          {/* Local, author-supplied HTML with inline SVG diagrams and MathML. */}
          <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <Separator className="my-8" />
          <section className="related">
            <h2>More writing</h2>
            {writing.filter(other => other.slug !== post.slug).map(other => (
              <p key={other.slug}><a href={"/writing/" + other.slug + "/"}>{other.title}</a> · {other.kicker}</p>
            ))}
            <Button asChild variant="outline" className="mt-6"><a href="/#writing"><ArrowLeft data-icon="inline-start" />Back to portfolio</a></Button>
          </section>
        </div>
      </main>
    </>
  );
}
