import Head from "next/head";
import { profile, researchAreas } from "@/content/profile";
import { absolute, preview } from "@/content/site";

const person = {
  "@type": "Person",
  "@id": absolute("/#person"),
  name: profile.name,
  url: absolute("/"),
  image: absolute("/media/ridham-patel-512.webp"),
  affiliation: { "@type": "CollegeOrUniversity", name: profile.university, url: profile.universityUrl },
  sameAs: [profile.links["Google Scholar"], profile.links.GitHub, profile.links.LinkedIn],
  knowsAbout: researchAreas.map(area => area.name),
};

type Props = {
  path: string;
  title: string;
  description: string;
  type: "ProfilePage" | "CollectionPage" | "CreativeWork" | "BlogPosting";
  published?: string;
  topic?: string;
  entries?: { name: string; path: string }[];
};

export default function Seo({ path, title, description, type, published, topic, entries }: Props) {
  const url = absolute(path);
  const image = absolute(preview(path));
  const article = type === "BlogPosting";
  const home = type === "ProfilePage";
  const imageAlt = home ? `${profile.name}, Machine Learning Researcher` : title;
  const data = {
    "@context": "https://schema.org",
    "@type": type, "@id": url + "#page", url, name: title, description, image, inLanguage: "en",
    isPartOf: { "@type": "WebSite", "@id": absolute("/#website"), name: profile.name, url: absolute("/") },
    ...(home ? { mainEntity: person } : { author: person }),
    ...(article && { headline: title.split(" | ")[0], datePublished: published, articleSection: topic }),
    ...(entries && { mainEntity: {
      "@type": "ItemList",
      itemListElement: entries.map((item, i) => ({
        "@type": "ListItem", position: i + 1, name: item.name, url: absolute(item.path),
      })),
    } }),
  };

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="author" content={profile.name} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={url} />
        <meta property="og:type" content={article ? "article" : "website"} />
        <meta property="og:site_name" content={profile.name} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={imageAlt} />
        {published && <meta property="article:published_time" content={published} />}
        {article && <meta property="article:author" content={person.url} />}
        {article && <meta property="article:section" content={topic} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:image:alt" content={imageAlt} />
      </Head>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
    </>
  );
}
