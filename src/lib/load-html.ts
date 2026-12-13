import { readFile } from "node:fs/promises";
import path from "node:path";

const root = path.join(process.cwd(), "src/content/html");

/** Reads a page body from src/content/html. Only call it from getStaticProps. */
export function loadHtml(name: string) {
  return readFile(path.join(root, `${name}.html`), "utf8");
}
