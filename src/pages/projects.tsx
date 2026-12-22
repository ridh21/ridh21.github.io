import Seo from "@/components/Seo";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import { ProjectList } from "@/components/Projects";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

const categories = Array.from(new Set(projects.map(project => project.category))).map(name => ({
  name,
  id: name.toLowerCase().replaceAll(" ", "-"),
  entries: projects.filter(project => project.category === name).sort((a, b) => b.year - a.year),
}));

export default function Projects() {
  return (
    <>
      <Seo path="/projects/" type="CollectionPage"
        title={`Research and Software Projects | ${profile.name}`}
        description="Explore Ridham Patel’s machine learning benchmarks, AI safety tools, open-source developer tools and applications."
        entries={projects.map(project => ({ name: project.name, path: `/projects/${project.id}/` }))} />
      <Navigation page="projects" />
      <main className="page-width archive">
        <Button asChild variant="link" className="px-0 has-data-[icon=inline-start]:pl-0">
          <a href="/#projects"><ArrowLeft data-icon="inline-start" />Back to portfolio</a>
        </Button>
        <h1>All Projects</h1>
        <nav aria-label="Project categories" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {categories.map(category => <a key={category.id} href={"#" + category.id}>{category.name} ({category.entries.length})</a>)}
        </nav>
        {categories.map(category => (
          <section key={category.id} id={category.id} className="mt-10">
            <h2 className="mb-5 border-b pb-3">{category.name}</h2>
            <ProjectList entries={category.entries} />
          </section>
        ))}
      </main>
    </>
  );
}
