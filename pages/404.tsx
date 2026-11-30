import Head from "next/head";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
export default function NotFoundPage() {
  return (
    <main id="main-content" className="not-found">
      <Head>
        <title>Page not found | Sathsara Ranasooriya</title>
        <meta name="robots" content="noindex,follow" key="robots" />
      </Head>
      <div className="container">
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>Let&apos;s get you back on track.</h1>
        <p>
          This page is unavailable. Explore my current projects from the
          portfolio.
        </p>
        <Link href="/" className="button button-primary">
          Back to portfolio
          <Icon name="arrow" />
        </Link>
      </div>
    </main>
  );
}
