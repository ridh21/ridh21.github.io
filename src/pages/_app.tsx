import BackToTop from "@/components/BackToTop";
import type { AppProps } from "next/app";
import dynamic from "next/dynamic";
import { ThemeProvider } from "next-themes";
import "@fontsource/lato/latin-400.css";
import "@fontsource/lato/latin-700.css";
import "@fontsource/lato/latin-400-italic.css";
import "@fontsource/lato/latin-700-italic.css";
import "../globals.css";
import "../style.css";
import "../figures.css";

const Feedback = process.env.NODE_ENV === "development"
  ? dynamic(() => import("agentation").then(module => module.Agentation), { ssr: false })
  : null;

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" disableTransitionOnChange>
      <Component {...pageProps} />
      <BackToTop />
      {Feedback && <Feedback className="right-4 bottom-[calc(4.5rem+env(safe-area-inset-bottom))]" endpoint="http://127.0.0.1:4747" />}
    </ThemeProvider>
  );
}
