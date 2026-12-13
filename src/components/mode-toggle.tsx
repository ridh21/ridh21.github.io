export type Mode = "engineer" | "academia";

const modes: { mode: Mode; label: string; href: string }[] = [
  { mode: "engineer", label: "Engineer", href: "/" },
  { mode: "academia", label: "Academia", href: "/research" },
];

/**
 * Two pages, one switch. Each mode is its own page, so both work without JavaScript and
 * both get indexed. Where the browser supports cross-document view transitions, the white
 * thumb slides from one label to the other (see .mode-thumb in globals.css).
 */
export function ModeToggle({ mode }: { mode: Mode }) {
  return (
    <nav aria-label="Mode" className="flex shrink-0 rounded-full bg-black/[0.05] p-[3px] text-[12px] leading-none sm:text-[13px] font-medium">
      {modes.map((m) => {
        const active = m.mode === mode;
        return (
          <a
            key={m.mode}
            href={m.href}
            aria-current={active ? "page" : undefined}
            className={`relative grid h-[26px] place-items-center rounded-full px-2.5 sm:h-7 sm:px-3 transition-colors duration-100 ease-out focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#3770ff]/60 ${
              active ? "text-heading" : "text-body hover:text-heading"
            }`}
          >
            {active && (
              <span
                aria-hidden="true"
                className="mode-thumb absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.08),0_0_0_0.5px_rgb(0_0_0/0.06)]"
              />
            )}
            <span className={`relative mode-label-${m.mode}`}>{m.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
