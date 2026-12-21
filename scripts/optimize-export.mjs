import { glob, readFile, writeFile } from "node:fs/promises";

// All content and links are static HTML. Give the browser a chance to paint
// them before fetching the hydration bundles. Start immediately on user intent.
function loadControls() {
  const template = document.getElementById("page-scripts");
  const events = ["pointerdown", "keydown", "focusin"];
  let observer;
  const deadline = setTimeout(start, 250);
  function start() {
    if (!template.isConnected) return;
    clearTimeout(deadline);
    observer?.disconnect();
    for (const event of events) window.removeEventListener(event, start, true);
    for (const original of template.content.querySelectorAll("script")) {
      const script = document.createElement("script");
      for (const attr of original.attributes) script.setAttribute(attr.name, attr.value);
      script.async = false;
      document.head.append(script);
    }
    template.remove();
  }
  for (const event of events) window.addEventListener(event, start, true);
  // Start as soon as the first content is painted, with a bounded fallback
  // for background tabs, slow stylesheets and browsers without paint entries.
  if (window.PerformanceObserver?.supportedEntryTypes?.includes("paint")) {
    observer = new PerformanceObserver(list => {
      if (list.getEntriesByName("first-contentful-paint").length) start();
    });
    observer.observe({ type: "paint", buffered: true });
  } else {
    requestAnimationFrame(() => requestAnimationFrame(start));
  }
}

for await (const file of glob("out/**/*.html")) {
  const original = await readFile(file, "utf8");
  // Preserve script order and attributes. Leave inline data and non-Next scripts alone.
  const bundles = [];
  const html = original.replace(/<script src="\/_next\/static\/[^"]+\.js" defer=""><\/script>/g, tag => {
    bundles.push(tag);
    return "";
  });
  if (!bundles.length) continue;
  const template = '<template id="page-scripts">' + bundles.join("") + '</template>';
  const setup = '<script>(' + loadControls.toString() + ')()</script>';
  await writeFile(file, html.replace("</body>", () => template + setup + "</body>"));
}
