import Head from "next/head";

export default function NotFound() {
  return (
    <main className="page-width py-20">
      <Head>
        <title>Page not found | Ridham Patel</title>
        <meta name="robots" content="noindex" />
      </Head>
      <h1>Page not found</h1>
      <p className="mt-4">Visit <a href="/">Ridham Patel’s portfolio</a> or browse <a href="/#publications">research publications</a>.</p>
    </main>
  );
}
