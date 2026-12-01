import { assetPath } from "@/utils/asset-path";
import { inter } from "@/utils/fonts";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Head from "next/head";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { MotionEffects } from "@/components/ui/motion-effects";
export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={inter.variable} id="top">
      <Head>
        <link
          rel="icon"
          type="image/x-icon"
          href={assetPath("/favicon.ico?v=9ba1db5c")}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="96x96"
          href={assetPath("/favicon.png?v=9ba1db5c")}
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href={assetPath("/apple-touch-icon.png?v=9ba1db5c")}
        />
      </Head>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header />
      <Component {...pageProps} />
      <Footer />
      <MotionEffects />
    </div>
  );
}
