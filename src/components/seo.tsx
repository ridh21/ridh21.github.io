import Head from "next/head";
import { absoluteUrl, site } from "@/lib/site";

type SeoProps = {
  /** Page title; the home page leaves it out and gets the bare name. */
  title?: string;
  description: string;
  path: string;
  ogImage: string;
  ogImageAlt: string;
  type?: "website" | "article";
  publishedTime?: string;
  /** Page scripts in public/scripts to fetch early (imports of the page script). */
  modulePreloads?: string[];
};

/** Title, canonical URL, Open Graph and Twitter tags for one page. */
export function Seo({ title, description, path, ogImage, ogImageAlt, type = "website", publishedTime, modulePreloads = [] }: SeoProps) {
  const fullTitle = title ? `${title} | ${site.name}` : site.homeTitle;
  const url = absoluteUrl(path);
  const image = absoluteUrl(ogImage);
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content={site.locale} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogImageAlt} />
      {type === "article" && publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {type === "article" && <meta property="article:author" content={absoluteUrl("/")} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={site.twitter.handle} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={ogImageAlt} />
      {modulePreloads.map((src) => (
        <link key={src} rel="modulepreload" href={`/scripts/${src}`} />
      ))}
    </Head>
  );
}
