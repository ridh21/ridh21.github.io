import { Head, Html, Main, NextScript } from "next/document";
import { site } from "@/lib/site";

/** Pages under these paths are prerendered when a visitor's pointer settles on a link to them. */
const speculationRules = JSON.stringify({
  prerender: [
    { where: { href_matches: "/writing/*" }, eagerness: "moderate" },
    { where: { href_matches: "/projects" }, eagerness: "moderate" },
    { where: { href_matches: ["/", "/research"] }, eagerness: "moderate" },
  ],
});

/**
 * A tab kept open across a deploy asks for a script or stylesheet that is gone,
 * and would sit there unstyled or with nothing working. Fetch the page afresh, once.
 */
const reloadOnStaleAsset = `addEventListener("error",function(e){var t=e.target,u=t instanceof HTMLScriptElement?t.src:t instanceof HTMLLinkElement&&t.rel==="stylesheet"?t.href:"";if(!/\\/(_next\\/static|scripts)\\//.test(u))return;try{if(sessionStorage.getItem("reloaded-for")===u)return;sessionStorage.setItem("reloaded-for",u)}catch(_){return}location.reload()},true);`;

/**
 * Sets data-theme on <html> before the first paint: the visitor's choice from the footer toggle
 * (localStorage "theme"), or else their system setting. A page prerendered or kept in the
 * back/forward cache checks again when shown, in case the theme changed meanwhile.
 */
const applyTheme = `(function(){var d=document.documentElement,q=matchMedia("(prefers-color-scheme: dark)");function a(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=q.matches?"dark":"light";d.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="dark"?"${site.themeColorDark}":"${site.themeColor}"}a();document.addEventListener("prerenderingchange",a);addEventListener("pageshow",function(e){if(e.persisted)a()})})()`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="theme-color" content={site.themeColor} />
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
        <meta name="author" content={site.name} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="preload" href="/fonts/GTWalsheimProRegular-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/GTWalsheimProMedium-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: speculationRules }} />
        <script dangerouslySetInnerHTML={{ __html: reloadOnStaleAsset }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
