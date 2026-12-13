/* Inline brand marks, sized to the surrounding text (1em). */

const inlineClass = "mr-[0.35em] hidden size-[1em] align-[-0.125em] text-heading sm:inline-block";

const X_PATH =
  "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z";
const GITHUB_PATH =
  "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2z";
const SCHOLAR_PATH =
  "M5.242 13.769 0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z";
const DOC_PATH = "M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM8 12v1.6h8V12zM8 16v1.6h8V16z";

export function XIcon({ inline = false }: { inline?: boolean }) {
  return inline ? (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={inlineClass}>
      <path fill="currentColor" d={X_PATH} />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path fill="currentColor" d={X_PATH} />
    </svg>
  );
}

export function GitHubIcon({ inline = false }: { inline?: boolean }) {
  return inline ? (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={inlineClass}>
      <path fill="currentColor" d={GITHUB_PATH} />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path fill="currentColor" d={GITHUB_PATH} />
    </svg>
  );
}

export function ScholarIcon({ inline = false }: { inline?: boolean }) {
  return inline ? (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={inlineClass}>
      <path fill="currentColor" d={SCHOLAR_PATH} />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path fill="currentColor" d={SCHOLAR_PATH} />
    </svg>
  );
}

export function DocIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={inlineClass}>
      <path fill="currentColor" d={DOC_PATH} />
    </svg>
  );
}

export function EmbsMark() {
  const blue = "#0b63a0";
  const purple = "#7a2783";
  return (
    <svg viewBox="-245 -48 960 960" aria-hidden="true" className="size-full">
      <g stroke={blue} strokeWidth="28" strokeLinecap="round">
        <path d="M205 52 290 45M165 302 262 293M85 430 348 413M165 553 247 546M195 803 290 798" />
      </g>
      <g fill={purple}>
        <circle cx="120" cy="55" r="46" />
        <circle cx="225" cy="180" r="46" />
        <circle cx="340" cy="288" r="46" />
        <circle cx="420" cy="408" r="46" />
        <circle cx="320" cy="540" r="46" />
        <circle cx="225" cy="680" r="46" />
        <circle cx="120" cy="810" r="46" />
      </g>
      <g fill={blue}>
        <circle cx="330" cy="45" r="46" />
        <circle cx="125" cy="305" r="46" />
        <circle cx="45" cy="430" r="46" />
        <circle cx="125" cy="555" r="46" />
        <circle cx="330" cy="800" r="46" />
      </g>
    </svg>
  );
}

/** The Openxcell mark on its own, for the round logo in the Experience list. */
export function OpenxcellMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="size-[18px] text-heading">
      <path fill="currentColor" d="M29.857 24a16 16 0 0 1-22.71 5.327L16 16zM2.145 8a16 16 0 0 1 22.71-5.327L16.001 16z" />
      <path
        fill="currentColor"
        d="M29.857 24c-6.933-4.596-9.22-13.813-5.12-21.15l.117-.176A16 16 0 0 1 29.857 24M2.3 8.093c6.865 4.673 9.063 13.925 4.845 21.234A16 16 0 0 1 2.143 8.002z"
      />
    </svg>
  );
}

export function OpenxcellIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={inlineClass}>
      <path fill="currentColor" d="M29.857 24a16 16 0 0 1-22.71 5.327L16 16zM2.145 8a16 16 0 0 1 22.71-5.327L16.001 16z" />
      <path
        fill="currentColor"
        d="M29.857 24c-6.933-4.596-9.22-13.813-5.12-21.15l.117-.176A16 16 0 0 1 29.857 24M2.3 8.093c6.865 4.673 9.063 13.925 4.845 21.234A16 16 0 0 1 2.143 8.002z"
      />
    </svg>
  );
}
