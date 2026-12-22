import Head from "next/head";

export default function NotFound() {
  return (
    <main className="page-width py-20">
      <Head>
        <title>Page Not Found | Ridham Patel</title>
        <meta name="robots" content="noindex" />
      </Head>
      <h1>Page Not Found</h1>
      <p className="mt-4">Visit <a href="/">Ridham Patel’s portfolio</a> or browse <a href="/#publications">research publications</a>.</p>
    </main>
  );
}
