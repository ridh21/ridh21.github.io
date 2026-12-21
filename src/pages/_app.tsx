import BackToTop from "@/components/BackToTop";
import type { AppProps } from "next/app";
import dynamic from "next/dynamic";
import localFont from "next/font/local";
import "../globals.css";
import "../style.css";
import "../figures.css";

const openSans = localFont({
  src: "../fonts/open-sans-latin.woff2",
  weight: "400 700",
  display: "swap",
});

const Feedback = process.env.NODE_ENV === "development"
  ? dynamic(() => import("agentation").then(module => module.Agentation), { ssr: false })
  : null;

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`html { font-family: ${openSans.style.fontFamily}; }`}</style>
      <Component {...pageProps} />
      <BackToTop />
      {Feedback && <Feedback className="right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))]" endpoint="http://127.0.0.1:4747" />}
    </>
  );
}
