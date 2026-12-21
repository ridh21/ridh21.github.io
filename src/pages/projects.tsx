import { JsonLd } from "@/components/json-ld";
import { ProjectCard } from "@/components/project-card";
import { SiteFooter } from "@/components/site-footer";
import { Seo } from "@/components/seo";
import { projects } from "@/content/projects";
import { absoluteUrl, site } from "@/lib/site";
import { identityNodes } from "@/lib/structured-data";

// Plain HTML: no Next.js client runtime on this page. (Next reads this flag at render
// time; its PageConfig type just does not list it.)
export const config = { unstable_runtimeJS: false } as {};

const description = "Explore Ridham Patel’s projects in AI security, robot learning and developer tools, including Kavastra, Say-Do-Watched and claude-switch.";
const url = absoluteUrl("/projects");

const collection = {
  "@type": "CollectionPage",
  "@id": `${url}#page`,
  url,
  name: `Projects | ${site.name}`,
  description,
  isPartOf: { "@id": `${absoluteUrl("/")}#website` },
  author: { "@id": `${absoluteUrl("/")}#person` },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": project.repo ? "SoftwareSourceCode" : "CreativeWork",
        name: project.title,
        description: project.description,
        url: project.url,
        ...(project.repo ? { codeRepository: project.repo } : {}),
        dateCreated: String(project.year),
        creator: { "@id": `${absoluteUrl("/")}#person` },
      },
    })),
  },
};

const structuredData = { "@context": "https://schema.org", "@graph": [...identityNodes, collection] };

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-page text-body px-5 pt-10 pb-12 sm:px-7 sm:py-16">
      <Seo title="Projects" description={description} path="/projects" ogImage={site.ogImage} ogImageAlt={`${site.name} · Projects`} />
      <div className="max-w-[38rem] mx-auto">
        <nav className="mb-8 leading-5">
          <a href="/" className="link">
            Home
          </a>
        </nav>
        <header className="mb-8">
          <h1 className="text-[15px] sm:text-base font-medium leading-[1.3] text-heading">Projects</h1>
          <p className="text-[15px] sm:text-base leading-[1.3] text-body">Everything I’ve built and shipped.</p>
        </header>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} heading="h2" eager={i < 2 ? "high" : i < 6} />
          ))}
        </div>
        <SiteFooter />
      </div>
      <JsonLd data={structuredData} />
    </main>
  );
}
