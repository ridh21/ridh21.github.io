import { pubTypes, publications, scholarUrl, type Publication, type PubType } from "@/content/research";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const action =
  "cursor-pointer rounded-sm text-heading underline decoration-hairline underline-offset-[3px] transition-[text-decoration-color] duration-100 ease-out hover:decoration-heading";

/**
 * Publications grouped by year, numbered per type (C1, J1…). TLDR and BibTeX open
 * in place through visually hidden checkboxes, so no JavaScript is needed.
 */
export function PublicationList() {
  const counters: Record<PubType, number> = { conference: 0, journal: 0, dataset: 0, patent: 0 };
  let hasEqual = false;
  return (
    <section className="mt-[2.4rem]">
      <div className="mb-[0.6rem] flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="text-[15px] sm:text-base font-medium leading-[1.3] text-heading">Publications</h2>
        <p className="text-xs leading-[1.3] text-body">
          {Object.values(pubTypes).map((t, i) => (
            <span key={t.letter}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              <span className="font-medium text-heading">{t.letter}</span> {t.plural}
            </span>
          ))}
        </p>
      </div>
      {publications.map((group) => (
        <div key={group.year} className="mt-4 first:mt-0">
          <p className="mb-1 text-[13px] sm:text-sm leading-[1.3] text-body tabular-nums">{group.year}</p>
          <ul className="list-none">
            {group.items.map((pub) => {
              counters[pub.type] += 1;
              if (pub.authors.some((a) => a.endsWith("†"))) hasEqual = true;
              const tag = `${pubTypes[pub.type].letter}${counters[pub.type]}`;
              return <PublicationItem key={pub.title} pub={pub} tag={tag} />;
            })}
          </ul>
        </div>
      ))}
      <p className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-xs leading-[1.4] text-body">
        {hasEqual && <span>† Equal contribution.</span>}
        <a href={scholarUrl} {...external} className={action}>
          Full list on Google Scholar
        </a>
      </p>
    </section>
  );
}

function PublicationItem({ pub, tag }: { pub: Publication; tag: string }) {
  const id = tag.toLowerCase();
  return (
    <li className="pub grid grid-cols-[2.25rem_1fr] gap-x-2 border-t border-hairline/60 py-3 first:border-t-0">
      <span className="mt-[2px] grid h-5 w-8 place-items-center rounded-[5px] bg-heading/[0.05] font-mono text-[11px] leading-none font-medium text-heading">
        <span className="sr-only">{pubTypes[pub.type].label} </span>
        {tag}
      </span>
      <div className="min-w-0">
        <h3 className="text-[14px] sm:text-[15px] leading-[1.4] text-pretty text-heading">{pub.title}</h3>
        <p className="mt-1 text-[13px] sm:text-sm leading-[1.45] text-body">
          {pub.authors.map((name, i) => {
            const equal = name.endsWith("†");
            const plain = equal ? name.slice(0, -1) : name;
            const label = (
              <>
                {plain}
                {equal && <sup>†</sup>}
              </>
            );
            return (
              <span key={name}>
                {plain === "Ridham Patel" ? <strong className="font-medium text-heading">{label}</strong> : label}
                {i < pub.authors.length - 1 && ", "}
              </span>
            );
          })}
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] sm:text-sm leading-[1.45] text-body">
          <span className="italic">{pub.venue}</span>
          {pub.note && (
            <span
              className={`rounded-full px-2 py-[3px] text-xs leading-none not-italic ${
                pub.done ? "bg-[#ddf2e5] text-[#1f6b42] dark:bg-[#16301f] dark:text-[#7fcf9f]" : "bg-heading/[0.05] text-heading"
              }`}
            >
              {pub.note}
            </span>
          )}
        </p>
        {(pub.tldr || pub.links?.length || pub.bibtex) && (
          <p className="mt-1.5 flex flex-wrap items-center gap-x-1 text-[13px] sm:text-sm leading-[1.6]">
            {[
              pub.tldr && (
                <label key="tldr" className={`${action} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#3770ff]/60`}>
                  <input type="checkbox" className="pub-tldr sr-only" aria-controls={`${id}-tldr`} />
                  TLDR
                </label>
              ),
              ...(pub.links ?? []).map((l) => (
                <a key={l.href} href={l.href} {...external} className={action}>
                  {l.label}
                </a>
              )),
              pub.bibtex && (
                <label key="bib" className={`${action} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#3770ff]/60`}>
                  <input type="checkbox" className="pub-bib sr-only" aria-controls={`${id}-bib`} />
                  BibTeX
                </label>
              ),
            ]
              .filter(Boolean)
              .flatMap((el, i) => (i === 0 ? [el] : [<span key={`sep${i}`} aria-hidden="true" className="px-1 text-hairline">|</span>, el]))}
          </p>
        )}
        {pub.tldr && (
          <p id={`${id}-tldr`} className="pub-panel pub-tldr-panel mt-2 rounded-lg bg-heading/[0.03] px-3 py-2 text-[13px] sm:text-sm leading-[1.55] text-pretty text-body">
            {pub.tldr}
          </p>
        )}
        {pub.bibtex && (
          <pre
            id={`${id}-bib`}
            tabIndex={0}
            aria-label={`BibTeX for ${pub.title}`}
            className="pub-panel pub-bib-panel mt-2 overflow-x-auto rounded-lg bg-code-bg px-3 py-2.5 font-mono text-[12px] leading-[1.55] text-heading"
          >
            <code>{pub.bibtex}</code>
          </pre>
        )}
      </div>
    </li>
  );
}
