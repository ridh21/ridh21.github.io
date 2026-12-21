import Seo from "@/components/Seo";
import type { GetStaticPaths, GetStaticProps } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/Navigation";
import { ProjectResources } from "@/components/Projects";
import { projects, type Project } from "@/content/projects";
import { profile } from "@/content/profile";

type Props = { project: Project; related: Pick<Project, "name" | "id">[] };

export const getStaticPaths: GetStaticPaths = () => ({
  paths: projects.map(({ id }) => ({ params: { id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props, { id: string }> = ({ params }) => {
  const project = projects.find(p => p.id === params?.id);
  if (!project) return { notFound: true };
  const related = projects.filter(p => p.category === project.category && p !== project)
    .map(({ name, id }) => ({ name, id }));
  return { props: { project, related } };
};

export default function ProjectPage({ project, related }: Props) {
  return (
    <>
      <Seo path={`/projects/${project.id}/`} type="CreativeWork"
        title={`${project.name} | ${profile.name}`} description={project.description} />
      <Navigation page="projects" />
      <main className="page-width max-w-3xl">
        <Button asChild variant="link" className="px-0 has-data-[icon=inline-start]:pl-0">
          <a href={"/projects/#project-" + project.id}><ArrowLeft data-icon="inline-start" />All projects</a>
        </Button>
        <article className="mt-7">
          <p className="text-sm text-muted-foreground">{project.category} · {project.year}</p>
          <h1 className="mt-2 text-balance wrap-anywhere md:text-4xl">{project.name}</h1>
          <p className="my-4 text-lg leading-relaxed">{project.description}</p>
          <ProjectResources project={project} />
          {project.recognition && <p className="mt-4 font-semibold">{project.recognition}</p>}
          <h2 className="mt-9 mb-3 text-pretty">{project.question}</h2>
          <p>{project.approach}</p>
          <p className="mt-3">{project.example}</p>
          {project.id === "say-do-watched" && <a className="mt-4 inline-block" href="/#say-do-watched">Benchmark summary and citation</a>}
        </article>
        <Separator className="my-8" />
        <nav aria-label="Related projects">
          <h2>More in {project.category}</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {related.map(other => (
              <li key={other.id}><a href={"/projects/" + other.id + "/"}>{other.name} <ArrowRight className="inline size-4" aria-hidden /></a></li>
            ))}
          </ul>
        </nav>
      </main>
    </>
  );
}
