import { experience, type Role } from "@/content/experience";
import { EmbsMark, OpenxcellMark } from "./icons";
import { MonthStamp } from "./month-stamp";

/**
 * Each role is a native <details>, so it opens and closes without JavaScript.
 * The newest role starts open; the height animates where the browser supports it.
 */
export function ExperienceList({ heading = "Experience" }: { heading?: string }) {
  return (
    <section className="mt-[2.4rem]">
      <h2 className="text-[15px] sm:text-base font-medium leading-[1.3] text-heading mb-[0.6rem]">{heading}</h2>
      <div className="-mx-3">
        {experience.map((role, i) => (
          <details key={role.company} open={i === 0} className="experience group/xp">
            <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg px-3 py-1.5 transition-colors duration-100 ease-out select-none hover:bg-black/[0.035] active:bg-black/[0.06] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#3770ff]/60 [&::-webkit-details-marker]:hidden">
              <Logo role={role} />
              <span className="min-w-0 flex-1 leading-[1.35]">
                <span className="block text-[14px] sm:text-[15px] text-pretty text-heading">{role.role}</span>
                <span className="block text-[13px] sm:text-sm text-body">{role.company}</span>
                <span className="block text-[13px] sm:text-sm text-body tabular-nums whitespace-nowrap sm:hidden">
                  <Duration role={role} />
                </span>
              </span>
              <span className="hidden shrink-0 text-[13px] sm:text-sm leading-[1.35] text-body tabular-nums whitespace-nowrap sm:block">
                <Duration role={role} />
              </span>
              <svg
                viewBox="0 0 12 12"
                aria-hidden="true"
                className="size-3 shrink-0 text-body transition-transform duration-200 ease-out group-open/xp:rotate-180 motion-reduce:transition-none"
              >
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <ul className="list-none space-y-1 pt-1 pr-3 pb-3 pl-[3.25rem] sm:pl-[3.5rem]">
              {role.points.map((point) => (
                <li
                  key={point}
                  className="relative text-[13px] sm:text-sm leading-[1.6] text-pretty text-body before:absolute before:top-[0.7em] before:-left-3 before:size-1 before:rounded-full before:bg-hairline"
                >
                  {point}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}

function Duration({ role }: { role: Role }) {
  return (
    <>
      <MonthStamp date={`${role.start}-01`} /> –{" "}
      {role.end ? <MonthStamp date={`${role.end}-01`} /> : "now"}
    </>
  );
}

function Logo({ role }: { role: Role }) {
  return (
    <span className="grid size-7 shrink-0 place-items-center overflow-hidden rounded-full sm:size-8 bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.08),0_1px_2px_rgb(0_0_0/0.06)]">
      {role.logo === "openxcell" ? (
        <OpenxcellMark />
      ) : role.logo === "embs" ? (
        <EmbsMark />
      ) : (
        <img src={role.logo} alt="" width={32} height={32} loading="lazy" decoding="async" className="size-full object-cover" />
      )}
    </span>
  );
}
