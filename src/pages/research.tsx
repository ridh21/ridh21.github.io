import { JsonLd } from "@/components/json-ld";
import { PageScript } from "@/components/page-script";
import { Profile } from "@/components/profile";
import { Seo } from "@/components/seo";
import { pubTypes, publications } from "@/content/research";
import { absoluteUrl, site } from "@/lib/site";
import { identityNodes } from "@/lib/structured-data";

// Plain HTML: no Next.js client runtime on this page.
export const config = { unstable_runtimeJS: false } as {};

const description =
  "Explore Ridham Patel’s papers, datasets and benchmarks on federated learning, machine unlearning, computer vision and robot safety.";

const home = absoluteUrl("/");
const url = absoluteUrl("/research");
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    ...identityNodes,
    {
      "@type": "ProfilePage",
      "@id": `${url}#page`,
      url,
      name: `Research and publications | ${site.name}`,
      description,
      mainEntity: { "@id": `${home}#person` },
      mentions: { "@id": `${url}#publications` },
      isPartOf: { "@id": `${home}#website` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#publications`,
      name: `Publications by ${site.name}`,
      itemListElement: publications
        .flatMap((g) => g.items)
        .map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": pubTypes[p.type].schema,
            name: p.title,
            ...(!p.done && p.note ? { creativeWorkStatus: p.note } : {}),
            author: p.authors.map((a) => {
              const name = a.replace(/†$/, "");
              return name === site.name ? { "@id": `${home}#person` } : { "@type": "Person", name };
            }),
            ...(p.links?.[0] ? { url: p.links[0].href } : {}),
            ...(p.tldr ? { description: p.tldr } : {}),
          },
        })),
    },
  ],
};

export default function Research() {
  return (
    <main className="min-h-screen bg-page text-body px-5 pt-10 pb-12 sm:px-7 sm:py-16">
      <Seo
        title="Research and publications"
        description={description}
        path="/research"
        ogImage="/og/research.png"
        ogImageAlt={`${site.name}, ${site.role}: research and publications`}
        modulePreloads={["hover-card.js", "details.js"]}
      />
      <Profile mode="academia" />
      <JsonLd data={structuredData} />
      <PageScript src="home.js" />
    </main>
  );
}
