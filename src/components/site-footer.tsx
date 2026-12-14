import type { ReactNode } from "react";
import { site } from "@/lib/site";

/**
 * Fills in the current time in India right after the clock is parsed, so it is there
 * before the first paint, then keeps it current on each minute boundary.
 */
const clockScript = `(function(){var t=document.currentScript.parentElement.querySelector("time"),f=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit"}),d=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});function s(){var n=new Date();t.textContent=f.format(n);t.dateTime=d.format(n)+"+05:30";setTimeout(s,60000-n%60000+50)}s()})()`;

/**
 * Wires up the theme switch. The choice is kept in localStorage ("theme"; none means system);
 * the head script in _document reads it on every page. Switching crossfades the page where
 * view transitions are supported. "System" follows the OS live, and other tabs follow along.
 * The switch stays hidden without JavaScript, where it could do nothing.
 */
const themeScript = `(function(){var f=document.currentScript.previousElementSibling,d=document.documentElement,q=matchMedia("(prefers-color-scheme: dark)"),m=document.querySelector('meta[name="theme-color"]'),p;function load(){try{p=localStorage.getItem("theme")}catch(e){}if(p!=="light"&&p!=="dark")p="system";f.querySelector('input[value="'+p+'"]').checked=true}function apply(animate){var t=p==="system"?(q.matches?"dark":"light"):p;if(d.dataset.theme===t)return;function go(){d.dataset.theme=t;if(m)m.content=t==="dark"?"${site.themeColorDark}":"${site.themeColor}"}if(animate&&document.startViewTransition&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.startViewTransition(go);else go()}load();f.hidden=false;f.addEventListener("change",function(e){p=e.target.value;try{p==="system"?localStorage.removeItem("theme"):localStorage.setItem("theme",p)}catch(_){}apply(true)});q.addEventListener("change",function(){if(p==="system")apply(true)});addEventListener("storage",function(e){if(e.key==="theme"){load();apply(true)}})})()`;

const themes: { value: "system" | "light" | "dark"; label: string; icon: ReactNode }[] = [
  {
    value: "system",
    label: "System",
    icon: (
      <>
        <rect x="2" y="3" width="12" height="8.5" rx="1.5" />
        <path d="M6 14h4M8 11.5V14" />
      </>
    ),
  },
  {
    value: "light",
    label: "Light",
    icon: (
      <>
        <circle cx="8" cy="8" r="2.75" />
        <path d="M8 1.5v1.25M8 13.25v1.25M1.5 8h1.25M13.25 8h1.25M3.4 3.4l.9.9M11.7 11.7l.9.9M3.4 12.6l.9-.9M11.7 4.3l.9-.9" />
      </>
    ),
  },
  {
    value: "dark",
    label: "Dark",
    icon: <path d="M13.5 9.6A5.75 5.75 0 0 1 6.4 2.5a5.75 5.75 0 1 0 7.1 7.1Z" />,
  },
];

function ThemeSwitch() {
  return (
    <>
      <fieldset hidden className="theme-switch relative flex rounded-full bg-heading/[0.05] p-[2px]">
        <legend className="sr-only">Theme</legend>
        <span aria-hidden="true" className="theme-thumb absolute top-[2px] left-[2px] size-6 rounded-full bg-raised shadow-thumb" />
        {themes.map((t) => (
          <label
            key={t.value}
            title={t.label}
            className="relative grid size-6 cursor-pointer place-items-center rounded-full text-body transition-colors duration-150 ease-out hover:text-heading has-checked:text-heading has-focus-visible:outline-2 has-focus-visible:outline-[#3770ff]/60"
          >
            <input type="radio" name="theme" value={t.value} className="sr-only" />
            <span className="sr-only">{t.label}</span>
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              className="size-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {t.icon}
            </svg>
          </label>
        ))}
      </fieldset>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
    </>
  );
}

export function SiteFooter({ className = "mt-16" }: { className?: string }) {
  return (
    <footer
      className={`${className} flex items-center justify-between gap-4 border-t border-hairline/70 pt-5 text-[13px] leading-[1.4] text-body sm:text-sm`}
    >
      <span>© {new Date().getFullYear()} {site.name}</span>
      <div className="flex items-center gap-4">
        <span className="inline-flex items-center gap-2 tabular-nums whitespace-nowrap">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-[#2c8f57]" />
          <span>
            <time className="text-heading">IST</time> in India
          </span>
          <script dangerouslySetInnerHTML={{ __html: clockScript }} />
        </span>
        <ThemeSwitch />
      </div>
    </footer>
  );
}
