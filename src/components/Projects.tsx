import { ArrowRight, Globe } from "lucide-react";
import { FaGithub, FaNpm } from "react-icons/fa6";
import { projects, type Project } from "@/content/projects";
import { Button } from "@/components/ui/button";

export function ProjectResources({ project }: { project: Project }) {
  const github = project.url.startsWith("https://github.com/");
  const npm = project.url.startsWith("https://www.npmjs.com/");
  const links = [
    { url: project.url, label: github ? "GitHub" : npm ? "npm" : "Live demo", Icon: github ? FaGithub : npm ? FaNpm : Globe },
    ...(project.repo ? [{ url: project.repo, label: "GitHub", Icon: FaGithub }] : []),
  ];
  return (
    <div className="-my-1 flex items-center gap-1 max-sm:-ml-2">
      {links.map(({ url, label, Icon }) => (
        <Button key={url} asChild variant="ghost" size="icon">
          <a href={url} target="_blank" rel="noopener noreferrer" title={label} aria-label={label + " for " + project.name}>
            <Icon aria-hidden className="size-[18px]" />
          </a>
        </Button>
      ))}
    </div>
  );
}

export function ProjectList({ entries }: { entries: Project[] }) {
  return (
    <div className="flex flex-col gap-6">
      {entries.map(project => (
        <article key={project.id} id={"project-" + project.id}
          className="grid items-baseline gap-x-4 gap-y-1 sm:grid-cols-[5rem_1fr_auto]">
          <time className="text-sm text-muted-foreground tabular-nums">{project.year}</time>
          <h3 className="text-base leading-snug">
            <a href={"/projects/" + project.id + "/"}>{project.name}</a>
          </h3>
          <div className="max-sm:order-last max-sm:mt-1"><ProjectResources project={project} /></div>
          <div className="text-sm leading-relaxed sm:col-span-2 sm:col-start-2">
            <p>{project.description}</p>
            {project.recognition && <p className="mt-1 text-muted-foreground">{project.recognition}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1}>
      <h2>Selected projects</h2>
      <ProjectList entries={projects.filter(project => project.selected)} />
      <Button asChild variant="link" className="mt-4 px-0 sm:ml-24">
        <a href="/projects/">See all projects <ArrowRight data-icon="inline-end" /></a>
      </Button>
    </section>
  );
}
