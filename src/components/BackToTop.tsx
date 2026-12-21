import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BackToTop() {
  const progress = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let frame: number | undefined;
    function update() {
      frame = undefined;
      const root = document.documentElement;
      const distance = root.scrollHeight - root.clientHeight;
      const fraction = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      progress.current?.setAttribute("stroke-dashoffset", String(100 * (1 - fraction)));
    }
    function schedule() {
      if (frame === undefined) frame = requestAnimationFrame(update);
    }
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, []);

  function goToTop() {
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    document.getElementById("page-top")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }

  return (
    <Button onClick={goToTop} aria-label="Back to top" title="Back to top" size="icon-lg" variant="outline"
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-20 size-11 rounded-full border-0 text-primary shadow-sm">
      <svg viewBox="0 0 44 44" className="absolute inset-0 size-full -rotate-90" fill="none" strokeWidth="2.5" aria-hidden>
        <circle cx="22" cy="22" r="20.5" className="stroke-border" />
        <circle ref={progress} cx="22" cy="22" r="20.5" stroke="currentColor" pathLength="100"
          strokeDasharray="100" strokeDashoffset="100" />
      </svg>
      <ArrowUp className="size-5" />
    </Button>
  );
}
