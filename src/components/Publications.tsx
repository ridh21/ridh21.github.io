import { Fragment, useEffect, useId, useRef, useState } from "react";
import { publications, topics, type Publication } from "../content/publications";
import { profile } from "../content/profile";
import { Check, ChevronDown, Copy, Download, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Entry = Publication & { year: string };
const papers: Entry[] = publications.flatMap(group => group.items.map(item => ({ ...item, year: group.year })));
const types = {
  conference: "Conference papers",
  journal: "Journal papers",
  dataset: "Datasets",
  benchmark: "Benchmarks",
  patent: "Patent applications",
};
const years = publications.map(group => group.year);
const defaults = { type: "", topic: "", year: "" };

function bibtexFor(item: Entry) {
  if (item.bibtex) return item.bibtex;
  // Mark unpublished work explicitly. A submission destination is not a venue.
  const authors = item.authors.map(name => name.replace("†", "")).join(" and ");
  const note = [item.venue, item.note].filter(Boolean).join(", ");
  return `@${item.type === "journal" ? "unpublished" : "misc"}{${item.id}${item.year},
  title  = {{${item.title}}},
  author = {${authors}},
  year   = {${item.year}},
  note   = {${note}}
}`;
}

function BibTeX({ item }: { item: Entry }) {
  const value = bibtexFor(item);
  const [status, setStatus] = useState("");
  const code = useRef<HTMLPreElement>(null);
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied");
    } catch {
      if (code.current) {
        const range = document.createRange();
        range.selectNodeContents(code.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus("Text selected. Press Ctrl+C or ⌘C.");
    }
  }

  return (
    <div className="rounded-lg bg-muted p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong>BibTeX</strong>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm" variant="outline">
            <a href={"data:text/plain;charset=utf-8," + encodeURIComponent(value)} download={item.id + ".bib"}>
              <Download data-icon="inline-start" />Download .bib
            </a>
          </Button>
          <Button size="sm" onClick={copy}>
            {status === "Copied" ? <Check data-icon="inline-start" /> : <Copy data-icon="inline-start" />}
            {status === "Copied" ? status : "Copy BibTeX"}
          </Button>
        </div>
      </div>
      <span role="status" className={status === "Copied" ? "sr-only" : ""}>{status}</span>
      <pre className="mt-3 whitespace-pre-wrap wrap-anywhere text-[0.8125rem] leading-relaxed" ref={code}>{value}</pre>
    </div>
  );
}

function Citation({ item }: { item: Entry }) {
  const [panel, setPanel] = useState<"Summary" | "BibTeX" | null>(null);
  const venue = item.venue ?? (item.type === "journal" ? "Journal paper" : undefined);
  return (
    <article id={item.id} aria-labelledby={item.id + "-title"} className="citation">
      <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-[23%_1fr] sm:gap-6 lg:gap-7">
        <picture className="block aspect-[2/1] w-full min-w-0 [content-visibility:auto] sm:mt-1 sm:aspect-[3/2]">
          <source type="image/avif" srcSet={`/media/${item.id}-320.avif 320w, /media/${item.id}-648.avif 648w`}
            sizes="(min-width: 75rem) 237px, (max-width: 639px) calc(100vw - 40px), (max-width: 1000px) 22vw, 216px" />
          <img className="size-full rounded-lg object-cover" src={"/illustrations/" + item.id + ".webp"}
            decoding="async" fetchPriority="low"
            alt={item.id === "ecosmart" ? "Waste sorting cabinet with three collection boxes" : ""}
            width="648" height="432" loading="lazy" />
        </picture>
        <div className="flex min-w-0 flex-col gap-1">
          <h3 id={item.id + "-title"} className="text-base leading-snug font-semibold text-pretty">
            {item.title}
          </h3>
          <p>
            {item.authors.map((name, i) => (
              <Fragment key={name}>
                {i > 0 && ", "}
                {name.replace("†", "") === profile.name ? <strong className="underline decoration-muted-foreground/50 underline-offset-3">{name}</strong> : name}
              </Fragment>
            ))}
            {item.authors.some(name => name.endsWith("†")) && <small> († Equal contribution)</small>}
          </p>
          <p className="text-muted-foreground">{[venue, item.year, item.note].filter(Boolean).join(" · ")}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {item.links?.map(link => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="font-medium">{link.label}</a>
            ))}
            {(["Summary", "BibTeX"] as const).map(name => (
              <Button key={name} variant="link" className="px-0 has-data-[icon=inline-end]:pr-0" aria-expanded={panel === name}
                aria-controls={item.id + "-detail"} onClick={() => setPanel(panel === name ? null : name)}>
                {name}<ChevronDown data-icon="inline-end" className={panel === name ? "size-3.5 rotate-180" : "size-3.5"} />
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div id={item.id + "-detail"} hidden={!panel} className="mt-3">
        {panel === "BibTeX" && <BibTeX item={item} />}
        {panel === "Summary" && (
          <div className="rounded-lg bg-muted p-4 leading-relaxed">
            <p>{item.summary}</p>
            {item.submittedTo && <p className="mt-2 text-muted-foreground">Submitted to <em>{item.submittedTo}</em>.</p>}
          </div>
        )}
      </div>
    </article>
  );
}

type Filters = typeof defaults;

function matchingPapers(filters: Filters) {
  return papers.filter(item =>
    (!filters.type || item.type === filters.type) &&
    (!filters.topic || item.topics.some(topic => topic === filters.topic)) &&
    (!filters.year || item.year === filters.year));
}

function Filter({ label, placeholder, options, value, onChange }: {
  label: string;
  placeholder: string;
  options: Record<string, string>;
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  return (
    <div className="grid min-w-0 gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value || "all"} onValueChange={next => onChange(next === "all" ? "" : next)}>
        <SelectTrigger id={id} className="w-full"><SelectValue /></SelectTrigger>
        <SelectContent position="popper" sideOffset={4}>
          <SelectGroup>
            <SelectItem value="all">{placeholder}</SelectItem>
            {Object.entries(options).map(([key, name]) => <SelectItem key={key} value={key}>{name}</SelectItem>)}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

function PublicationFilters({ filters, apply }: { filters: Filters; apply: (next: Filters) => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(filters);
  const count = matchingPapers(draft).length;
  const active = [
    types[filters.type as keyof typeof types],
    topics[filters.topic as keyof typeof topics],
    filters.year,
  ].filter(Boolean);
  return (
    <>
      <div className="section-heading flex-nowrap">
        <h2>Research Publications</h2>
        <Popover open={open} onOpenChange={next => {
          if (next) setDraft(filters);
          setOpen(next);
        }}>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <SlidersHorizontal data-icon="inline-start" />
              Filters{active.length ? " (" + active.length + ")" : ""}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" collisionPadding={16} sideOffset={8} aria-labelledby="filter-title"
            className="max-h-[var(--radix-popover-content-available-height)] w-84 max-w-[calc(100vw-2rem)] gap-4 overflow-y-auto p-4">
            <PopoverHeader className="flex-row items-center justify-between">
              <PopoverTitle id="filter-title">Filter Publications</PopoverTitle>
              <Button variant="ghost" size="icon-sm" aria-label="Close filters" onClick={() => setOpen(false)}><X /></Button>
            </PopoverHeader>
            <Filter label="Research area" placeholder="All topics" options={topics} value={draft.topic}
              onChange={topic => setDraft({ ...draft, topic })} />
            <div className="grid gap-3 min-[360px]:grid-cols-[minmax(0,1fr)_6.25rem]">
              <Filter label="Type" placeholder="All types" options={types} value={draft.type}
                onChange={type => setDraft({ ...draft, type })} />
              <Filter label="Year" placeholder="All years" options={Object.fromEntries(years.map(y => [y, y]))} value={draft.year}
                onChange={year => setDraft({ ...draft, year })} />
            </div>
            <Separator />
            <div role="status" className={count ? "sr-only" : "text-muted-foreground"}>
              {count ? count + (count === 1 ? " result" : " results") : "No matches. Try another area, type or year."}
            </div>
            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={() => setDraft(defaults)}>Reset</Button>
              <Button disabled={!count} onClick={() => { apply(draft); setOpen(false); }}>
                Show {count} {count === 1 ? "result" : "results"}
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <div role="status">
        {active.length > 0 && (
          <div className="mt-2 flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
            <span>{active.join(" · ")}</span>
            <Button variant="link" size="sm" onClick={() => apply(defaults)}>Clear filters<X data-icon="inline-end" /></Button>
          </div>
        )}
      </div>
    </>
  );
}

export default function Publications() {
  const [filters, setFilters] = useState(defaults);
  const visible = matchingPapers(filters);

  useEffect(() => {
    let frame: number;
    function followHash() {
      cancelAnimationFrame(frame);
      const hash = window.location.hash.slice(1);
      const topic = hash.replace(/^topic-/, "");
      let target = "publications";
      if (hash.startsWith("topic-") && Object.hasOwn(topics, topic)) setFilters({ ...defaults, topic });
      else if (years.includes(hash)) setFilters({ ...defaults, year: hash });
      else if (papers.some(paper => paper.id === hash)) {
        setFilters(defaults);
        target = hash;
      } else return;
      frame = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
    }
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followHash);
    };
  }, []);

  function apply(next: Filters) {
    setFilters(next);
    window.history.replaceState(window.history.state, "", "#publications");
  }

  return (
    <section id="publications" tabIndex={-1}>
      <PublicationFilters filters={filters} apply={apply} />
      <div className="mt-5 flex flex-col gap-8">
        {visible.map(item => <Citation item={item} key={item.id} />)}
      </div>
    </section>
  );
}
