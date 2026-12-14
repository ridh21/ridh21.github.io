import { Frame, ProjectArtWindow } from "@/components/project-art";
import type { Project, ProjectWindow } from "@/content/projects";

/*
 * A project as a card: the hover card's shell, with a pixel sky and a small app
 * window inside the cover. The window is drawn in HTML so it stays crisp and uses
 * the site's fonts; every size inside the cover is in cqw (1cqw = 8px on the
 * 800px-wide reference art; the card crops it to 800×420), so it scales with the card.
 */

/* The art keeps the light accent in dark mode too: it sits on its own white window. */
const accent = "text-[#b1523b]";

type CardProps = {
  project: Project;
  /** Load the sky right away; for cards in the first screen. `"high"` also fetches it first (the page's LCP). */
  eager?: boolean | "high";
  /** Heading level for the title, one below the section's heading. */
  heading?: "h2" | "h3";
};

export function ProjectCard({ project, eager = false, heading: Heading = "h3" }: CardProps) {
  const external = /^https?:\/\//.test(project.url);
  return (
    <a
      href={project.url}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group block rounded-[14px] outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#3770ff]/60"
    >
      <article className="h-full overflow-hidden rounded-[14px] bg-surface p-1.5 shadow-card transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none">
        {/*
         * A picture of the project: hidden from assistive tech, the title and description say it.
         * In dark mode the bright art is toned down to sit on the page, and comes back to full colour on hover.
         */}
        <div
          aria-hidden="true"
          className="@container relative aspect-[800/420] overflow-hidden rounded-[8px] outline-1 -outline-offset-1 outline-black/10 transition-[filter] duration-200 ease-out select-none motion-reduce:transition-none dark:brightness-[0.82] dark:saturate-[0.85] dark:group-hover:brightness-100 dark:group-hover:saturate-100 dark:group-focus-visible:brightness-100 dark:group-focus-visible:saturate-100"
        >
          <img
            src={`/images/projects/bg/${project.background}.png`}
            alt=""
            width={200}
            height={126}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager === "high" ? "high" : undefined}
            decoding="async"
            className="absolute inset-0 size-full object-cover [image-rendering:pixelated]"
          />
          {/*
           * The window is laid out at 4× and scaled down, so it looks the same but its text keeps a
           * real size (Lighthouse's legible-text check reads computed sizes, not the scale).
           */}
          <div className="@container absolute top-0 left-0 h-[400%] w-[400%] origin-top-left scale-25">
            <Window window={project.window} />
          </div>
        </div>
        <div className="px-1.5 pt-2 pb-1 text-[13px] leading-[1.35]">
          <Heading className="font-medium text-heading">{project.title}</Heading>
          <p className="text-body text-pretty">{project.description}</p>
        </div>
      </article>
    </a>
  );
}

function Window({ window: w }: { window: ProjectWindow }) {
  if (w.variant === "art") return <ProjectArtWindow art={w.art} />;
  return (
    <Frame clip={false} bar={<span className="truncate text-[1.9cqw] leading-[1.25] text-[#6f6f6f]">{w.title}</span>}>
      <div className="px-[4.5cqw] pt-[3.6cqw]">
        <WindowBody window={w} />
      </div>
    </Frame>
  );
}

function WindowBody({ window: w }: { window: Exclude<ProjectWindow, { variant: "art" }> }) {
  switch (w.variant) {
    case "code":
      return (
        <div className="font-mono text-[3.3cqw] leading-[5.3cqw] whitespace-pre text-body">
          {w.lines.map((line, i) =>
            i === w.highlight ? (
              <div key={i} className={`-mx-[4.5cqw] bg-[#faf3f0] px-[4.5cqw] ${accent}`}>
                {line}
              </div>
            ) : (
              <div key={i}>
                {line.split(/("[^"]*")/).map((part, j) =>
                  part.startsWith('"') ? (
                    <span key={j} className="text-heading">
                      {part}
                    </span>
                  ) : (
                    part
                  ),
                )}
              </div>
            ),
          )}
        </div>
      );
    case "terminal":
      return (
        <div className="font-mono text-[3.2cqw] leading-[5.3cqw] whitespace-pre text-body">
          {w.lines.map((line, i) =>
            line.startsWith("$ ") ? (
              <div key={i} className="text-heading">
                <span className={accent}>$</span>
                {line.slice(1)}
              </div>
            ) : (
              <div key={i} className={i === w.highlight ? `-mx-[4.5cqw] bg-[#faf3f0] px-[4.5cqw] ${accent}` : undefined}>
                {line}
              </div>
            ),
          )}
        </div>
      );
    case "stats":
      return (
        <div className="grid grid-cols-[1fr_1.05fr_auto] items-center gap-x-[3cqw] gap-y-[4.2cqw] pt-[0.6cqw]">
          {w.rows.map((row, i) => {
            const on = i === w.highlight;
            return (
              <div key={i} className="contents">
                <span className={`truncate text-[3cqw] leading-[1.25] ${on ? "font-medium text-heading" : "text-body"}`}>
                  {row.label}
                </span>
                <span className="flex h-[2.8cqw] items-center">
                  <span
                    className={`h-full rounded-[0.6cqw] ${on ? "bg-[#b1523b]" : "bg-[#d7d7d7]"}`}
                    style={{ width: `max(0.6cqw, ${Math.round(row.bar * 100)}%)` }}
                  />
                </span>
                <span className={`text-right font-mono text-[2.8cqw] leading-none ${on ? accent : "text-body"}`}>{row.value}</span>
              </div>
            );
          })}
        </div>
      );
    case "list":
      return (
        <ul className="-mt-[1.4cqw]">
          {w.items.map((item, i) => (
            <li key={i} className="flex items-center gap-[2.4cqw] border-b-[4px] border-black/[0.06] py-[2.8cqw] last:border-0">
              <span
                className={`grid size-[3.6cqw] shrink-0 place-items-center rounded-full ${
                  item.done ? "bg-[#b1523b]" : "border-[0.3cqw] border-dashed border-[#c4c4c4]"
                }`}
              >
                {item.done && <span className="mb-[0.4cqw] h-[1.8cqw] w-[1cqw] rotate-45 border-r-[0.45cqw] border-b-[0.45cqw] border-white" />}
              </span>
              <span className={`min-w-0 flex-1 truncate text-[3.1cqw] leading-[1.25] ${item.done ? "text-heading" : "text-body"}`}>{item.label}</span>
              {item.meta && <span className="shrink-0 font-mono text-[2.7cqw] leading-none text-body">{item.meta}</span>}
            </li>
          ))}
        </ul>
      );
    case "pills": {
      const rest = w.items.filter((_, i) => i !== w.accent);
      const sticker = w.accent === undefined ? undefined : w.items[w.accent];
      const pill = "grid h-[10.5cqw] place-items-center rounded-[1.8cqw] px-[2cqw] text-[3.1cqw] leading-none font-medium";
      return (
        <div className="relative">
          <div className="grid grid-cols-[1fr_2fr] gap-[1.8cqw]">
            {rest.map((label, i) => (
              <span key={i} className={`${pill} bg-[#f0f0f0] text-heading ${i === 0 ? "col-span-2" : ""}`}>
                <span className="truncate leading-[1.25]">{label}</span>
              </span>
            ))}
            {rest.length % 2 === 0 && <span className={`${pill} border-[0.3cqw] border-dashed border-[#cfcfcf]`} />}
          </div>
          {sticker && (
            <span
              className={`${pill} absolute top-[20.5cqw] -right-[6.5cqw] left-[6.5cqw] h-[10cqw] -rotate-[5deg] bg-[#b1523b] text-white shadow-[0_1cqw_2cqw_rgb(0_0_0/0.15)]`}
            >
              {sticker}
            </span>
          )}
        </div>
      );
    }
  }
}
