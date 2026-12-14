import { JsonLd } from "@/components/json-ld";
import { PageScript } from "@/components/page-script";
import { Profile } from "@/components/profile";
import { Seo } from "@/components/seo";
import { absoluteUrl, site } from "@/lib/site";
import { identityNodes } from "@/lib/structured-data";

// Plain HTML: no Next.js client runtime on this page. (Next reads this flag at render
// time; its PageConfig type just does not list it.)
export const config = { unstable_runtimeJS: false } as {};

const home = absoluteUrl("/");
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    ...identityNodes,
    {
      "@type": "ProfilePage",
      "@id": `${home}#profile`,
      url: home,
      name: site.name,
      mainEntity: { "@id": `${home}#person` },
      isPartOf: { "@id": `${home}#website` },
    },
  ],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-page text-body px-5 pt-10 pb-12 sm:px-7 sm:py-16">
      <Seo description={site.description} path="/" ogImage={site.ogImage} ogImageAlt={`${site.name}, ${site.role}`} modulePreloads={["hover-card.js", "details.js"]} />
      <Profile mode="engineer" />
      <JsonLd data={structuredData} />
      <PageScript src="home.js" />
    </main>
  );
}
