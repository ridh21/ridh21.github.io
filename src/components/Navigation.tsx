import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { profile } from "@/content/profile";

const sections = {
  home: "About", news: "News", research: "Research", publications: "Publications",
  experience: "Experience", projects: "Projects", writing: "Writing",
};

export default function Navigation({ page = "home" }: { page?: "home" | "writing" | "projects" }) {
  const [current, setCurrent] = useState<string>(page);
  const home = page === "home";
  const destination = useRef<string | null>(null);

  useEffect(() => {
    if (!home) return;
    const sectionsOnPage = Object.keys(sections).map(id => document.getElementById(id));
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // The last sections can share the same scroll position on tall screens.
      const target = sectionsOnPage.find(section => section?.id === window.location.hash.slice(1));
      if (atEnd && target && target.getBoundingClientRect().top >= 56) {
        setCurrent(target.id);
        return;
      }
      const active = sectionsOnPage.filter(el => el && el.getBoundingClientRect().top <= 110).at(-1);
      setCurrent(atEnd ? "writing" : active?.id ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [home]);

  return (
    <header id="page-top" tabIndex={-1} className="masthead">
      <div className="page-width nav-row">
        {!home && <a href="/#home" className="brand">{profile.name}</a>}
        <NavigationMenu aria-label="Main" className={home ? "hidden max-w-none justify-start min-[840px]:flex" : "hidden max-w-none lg:flex"} viewport={false}>
          <NavigationMenuList className="gap-6 lg:gap-7">
            {Object.entries(sections).map(([id, label]) => (
              <NavigationMenuItem key={id}>
                <NavigationMenuLink href={"/#" + id} aria-current={current === id ? "location" : undefined}
                  className="relative h-15 rounded-none px-0 font-medium text-foreground hover:bg-transparent hover:text-primary focus:bg-transparent aria-[current]:text-primary">
                  {label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className={home ? "flex w-full flex-row-reverse items-center justify-between min-[840px]:w-auto" : "flex items-center gap-3"}>
          <div className="flex items-center gap-3">
            <Button variant="link" asChild className="px-0 has-data-[icon=inline-end]:pr-0">
              <a href={profile.links.CV} target="_blank" rel="noopener noreferrer" aria-label="CV (PDF, opens in new tab)"><span className="hidden sm:inline">Curriculum vitae</span><span className="sm:hidden">CV</span><ArrowUpRight data-icon="inline-end" /></a>
            </Button>
            <ThemeToggle />
          </div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size={home ? "lg" : "icon-lg"} aria-label="Open navigation" className={home ? "-ml-2 min-[840px]:hidden" : "-mr-2 lg:hidden"}>
                <Menu data-icon="inline-start" />
                {home && sections[current as keyof typeof sections]}
              </Button>
            </SheetTrigger>
            <SheetContent side={home ? "left" : "right"} aria-describedby={undefined} className="max-w-72"
              onCloseAutoFocus={event => {
                // Restoring focus to the trigger interrupts in-page scrolling as the sheet closes.
                const target = destination.current && document.getElementById(destination.current);
                destination.current = null;
                if (target) {
                  event.preventDefault();
                  target.focus({ preventScroll: true });
                }
              }}>
              <SheetHeader><SheetTitle>{profile.name}</SheetTitle></SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-3">
                {Object.entries(sections).map(([id, label]) => (
                  <SheetClose key={id} asChild>
                    <Button asChild variant={current === id ? "secondary" : "ghost"} className="h-11 justify-start">
                      <a href={"/#" + id} aria-current={current === id ? "location" : undefined}
                        onClick={event => {
                          if (home && !event.metaKey && !event.ctrlKey && !event.shiftKey) destination.current = id;
                        }}>{label}</a>
                    </Button>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
