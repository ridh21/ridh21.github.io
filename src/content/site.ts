export const origin = "https://ridhampatel.com";
export const absolute = (path: string) => new URL(path, origin).href;
export const preview = (path: string) =>
  "/og/" + (path === "/" ? "ridham-patel" : path.slice(1, -1).replaceAll("/", "-")) + ".jpg";
