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
  "Ridham Patel’s machine learning research: publications on federated learning, machine unlearning, face recognition and embodied AI safety, with datasets, a patent and research projects.";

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
      isPartOf: { "@id": `${home}#website` },
    },
    {
      "@type": "ItemList",
      name: `Publications by ${site.name}`,
      itemListElement: publications
        .flatMap((g) => g.items.map((p) => ({ ...p, year: g.year })))
        .map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": pubTypes[p.type].schema,
            name: p.title,
            datePublished: p.year,
            author: p.authors.map((a) => {
              const name = a.replace(/†$/, "");
              return name === site.name ? { "@id": `${home}#person` } : { "@type": "Person", name };
            }),
            ...(p.links?.[0] ? { url: p.links[0].href } : {}),
            ...(p.tldr ? { abstract: p.tldr } : {}),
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
