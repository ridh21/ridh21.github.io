import { DocIcon, GitHubIcon, OpenxcellIcon, ScholarIcon, XIcon } from "./icons";
import { ExperienceList } from "./experience-list";
import { ModeToggle, type Mode } from "./mode-toggle";
import { PostList } from "./post-list";
import { ProjectCard } from "./project-card";
import { PublicationList } from "./publication-list";
import { SiteFooter } from "./site-footer";
import { writing } from "@/content/posts";
import { academiaProjects, featuredProjects } from "@/content/projects";
import { site } from "@/lib/site";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const paragraph = "text-[15px] sm:text-base leading-[1.55] mb-[1.4rem]";
const chip =
  "relative grid h-7 min-w-9 place-items-center rounded-md bg-heading/[0.05] px-2 text-[11px] leading-none font-medium tracking-[0.04em] text-heading/70 transition-colors duration-100 ease-out after:absolute after:-inset-x-1 after:-inset-y-2 active:bg-heading/[0.1]";

/**
 * The home page body, shared by both modes. Academia (/research) is the same page with
 * Publications first, a Google Scholar link, and the research projects in the cards.
 */
export function Profile({ mode }: { mode: Mode }) {
  const academia = mode === "academia";
  return (
      <div className="max-w-[38rem] mx-auto">
        <header className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-[15px] sm:text-base font-medium leading-[1.3] text-heading">{site.name}</h1>
            <p className="text-[15px] sm:text-base leading-[1.3] text-body">{site.role}</p>
          </div>
          <ModeToggle mode={mode} />
        </header>

        {/* The intro’s links get a design-tool selection frame on hover (public/scripts/details.js). */}
        <div data-select className="relative">
          {/* On phones the intro is one line; the dots reveal the rest without JavaScript. */}
          <input id="intro-more" type="checkbox" aria-label="More about both" className="peer sr-only sm:hidden" />
          <p
            className={`${paragraph} !mb-3 peer-checked:hidden peer-focus-visible:[&>label]:outline-2 peer-focus-visible:[&>label]:outline-offset-2 peer-focus-visible:[&>label]:outline-[#3770ff]/60 sm:hidden`}
          >
            Hey! I’m a master’s student at{" "}
            <a href="https://ldce.ac.in" {...external} className="link">
              LDCE
            </a>
            , and before that at{" "}
            <a href="https://www.openxcell.com" {...external} className="link">
              Openxcell
            </a>
            <label
              htmlFor="intro-more"
              className="relative ml-1.5 inline-flex cursor-pointer items-center gap-[3px] rounded-md bg-heading/[0.07] p-[7px] align-[2px] transition-colors duration-100 ease-out select-none after:absolute after:-inset-3 active:bg-heading/[0.12]"
            >
              <span className="size-[3px] rounded-full bg-body" />
              <span className="size-[3px] rounded-full bg-body" />
              <span className="size-[3px] rounded-full bg-body" />
            </label>
          </p>
          <div className="hidden peer-checked:block peer-checked:animate-[intro-more_420ms_cubic-bezier(0.19,1,0.22,1)] motion-reduce:animate-none sm:block">
            <p className={paragraph}>
              Hey! I’m a master’s student at{" "}
              <a href="https://ldce.ac.in" {...external} className="link">
                LDCE
              </a>
              , where I do machine learning research, mostly in computer vision. My work primarily revolves around{" "}
              <a href="/writing/federated-learning" className="link">federated learning</a>,{" "}
              <a href="/writing/machine-unlearning" className="link">machine unlearning</a> and their practical
              applications in computer vision.
            </p>
            <p className={paragraph}>
              Before my master’s, I was an Associate Software Engineer – AI at <OpenxcellIcon />
              <a href="https://www.openxcell.com" {...external} className="link">
                Openxcell
              </a>
              , building custom AI solutions for international clients in Saudi Arabia and Australia. Most of my time went
              into shipping{" "}
              <a href="https://aynigma.ai" {...external} className="link">
                Aynigma
              </a>
              , a platform for red-teaming and blue-teaming AI systems, where I was the lead developer for its core backend
              architecture and infrastructure.
            </p>
            <p className={paragraph}>
              Lately, I’ve been exploring AI security, particularly the interpretability of frontier language models.
              I’m also experimenting with robot learning in simulation and exploring how security techniques developed
              for LLMs can extend to vision-language-action (VLA) models in robotics.
            </p>
          </div>

          <nav aria-label="Elsewhere" className="mb-[1.4rem] flex gap-2 sm:hidden">
            <a href={site.twitter.url} {...external} aria-label="Twitter" className={chip}>
              <XIcon />
            </a>
            <a href={site.github.url} {...external} aria-label="GitHub" className={chip}>
              <GitHubIcon />
            </a>
            {academia && (
              <a href={site.scholar} {...external} aria-label="Google Scholar" className={chip}>
                <ScholarIcon />
              </a>
            )}
            <a href={site.resume} {...external} className={chip} title="Résumé">
              CV
            </a>
          </nav>
          <p className={`${paragraph} hidden sm:block`}>
            Say hi on <XIcon inline />
            <a href={site.twitter.url} {...external} className="link">
              Twitter
            </a>
            , see my code on <GitHubIcon inline />
            <a href={site.github.url} {...external} className="link">
              GitHub
            </a>
            {academia && (
              <>
                , find my papers on <ScholarIcon inline />
                <a href={site.scholar} {...external} className="link whitespace-nowrap">
                  Google Scholar
                </a>
              </>
            )}
            , or read my <DocIcon />
            <a href={site.resume} target="_blank" className="link">
              résumé
            </a>
            .
          </p>
        </div>

        {academia && <PublicationList />}
        <ExperienceList />

        <section className="mt-[2.4rem]">
          <h2 className="text-[15px] sm:text-base font-medium leading-[1.3] text-heading mb-[0.6rem]">Projects</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(academia ? academiaProjects : featuredProjects).map((project, i) => (
              <ProjectCard key={project.slug} project={project} eager={i < 2 ? "high" : false} />
            ))}
          </div>
          <a
            href="/projects"
            className="-mx-3 mt-3 flex items-baseline justify-between gap-6 rounded-lg px-3 py-[0.3rem] text-[15px] sm:text-base leading-[1.55] transition-colors duration-100 ease-out hover:bg-hover active:bg-press"
          >
            <span className="text-heading">All projects I’ve built and shipped</span>
            <span className="shrink-0 text-body" aria-hidden="true">
              →
            </span>
          </a>
        </section>

        <PostList heading="Writing" base="/writing" posts={writing} />
        <SiteFooter />
      </div>
  );
}
