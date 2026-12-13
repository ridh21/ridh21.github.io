import { site } from "@/lib/site";

/**
 * Fills in the current time in India right after the clock is parsed, so it is there
 * before the first paint, then keeps it current on each minute boundary.
 */
const clockScript = `(function(){var t=document.currentScript.previousElementSibling.querySelector("time"),f=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit"}),d=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});function s(){var n=new Date();t.textContent=f.format(n);t.dateTime=d.format(n)+"+05:30";setTimeout(s,60000-n%60000+50)}s()})()`;

export function SiteFooter({ className = "mt-16" }: { className?: string }) {
  return (
    <footer className={`${className} flex items-center justify-between gap-6 border-t border-hairline/70 pt-5 text-[13px] sm:text-sm leading-[1.4] text-body`}>
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span className="inline-flex items-center gap-2 tabular-nums">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-[#2c8f57]" />
        <span>
          <time className="text-heading">IST</time> in India
        </span>
      </span>
      <script dangerouslySetInnerHTML={{ __html: clockScript }} />
    </footer>
  );
}
