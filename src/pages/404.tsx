import Head from "next/head";
import { site } from "@/lib/site";

// Plain HTML: no Next.js client runtime on this page. (Next reads this flag at render
// time; its PageConfig type just does not list it.)
export const config = { unstable_runtimeJS: false } as {};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-page text-body px-5 pt-10 pb-12 sm:px-7 sm:py-16">
      <Head>
        <title>{`Not found | ${site.name}`}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <div className="max-w-[38rem] mx-auto">
        <header className="mb-8">
          <h1 className="text-[15px] sm:text-base font-medium leading-[1.3] text-heading">Not found</h1>
          <p className="text-[15px] sm:text-base leading-[1.3] text-body">There’s nothing at this address.</p>
        </header>
        <p className="text-[15px] sm:text-base leading-[1.55]">
          <a href="/" className="link">
            Home
          </a>
        </p>
      </div>
    </main>
  );
}
