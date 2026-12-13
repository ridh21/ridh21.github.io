/**
 * Renders prebuilt markup from src/content/html as-is. The page scripts
 * in public/scripts are free to change it after load.
 */
export function HtmlContent({ html }: { html: string }) {
  return <div className="contents" dangerouslySetInnerHTML={{ __html: html }} />;
}
