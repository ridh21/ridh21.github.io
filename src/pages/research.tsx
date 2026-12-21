import Head from "next/head";
import { absolute } from "@/content/site";

// Preserve incoming links to the previous portfolio on static hosting.
export default function ResearchRedirect() {
  return (
    <main className="page-width py-20">
      <Head>
        <title>Research | Ridham Patel</title>
        <meta httpEquiv="refresh" content="0; url=/#research" />
        <link rel="canonical" href={absolute("/")} />
      </Head>
      <h1>Research</h1>
      <p><a href="/#research">Continue to research and publications</a></p>
    </main>
  );
}
