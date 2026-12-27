import { raw } from "hono/html";
import { Child } from "hono/jsx";

import { GA_MEASUREMENT_ID, SITE_NAME, SITE_URL } from "../config/site";
import { CSS_VERSION } from "../generated/css-version";

import { Footer } from "./Footer";
import { Logo } from "./Logo";
import { Navigation } from "./Navigation";

type Props = {
  title: string;
  /** Highlights the matching navigation item */
  currentPath: string;
  /** Path used for canonical / og:url. Defaults to `currentPath`; `null` omits them (e.g. 404). */
  canonicalPath?: string | null;
  description?: string;
  ogImage?: string;
  children: Child;
};
const DEFAULT_DESCRIPTION = `こんにちは、ソフトウェアエンジニア 4okimi7uki のサイトです。フロントエンドを中心とした開発の日々を綴ったり綴らなかったり、筋トレの記録を残したり残さなかったりするページです。 / Hi, I'm 4okimi7uki, a software engineer. I sometimes write about my frontend development, sometimes log my workouts, and sometimes do neither.`;
const DEFAULT_OG_IMAGE = `${SITE_URL}/image/default-og.png`;

export const Layout = ({
  title,
  currentPath,
  canonicalPath = currentPath,
  ogImage,
  description,
  children,
}: Props) => {
  const pageTitle = `${title} - ${SITE_NAME}`;
  const pageDescription = description ?? DEFAULT_DESCRIPTION;
  const pageOgImage = ogImage ?? DEFAULT_OG_IMAGE;
  const pageUrl = canonicalPath === null ? null : `${SITE_URL}${canonicalPath}`;
  return (
    <>
      {raw("<!DOCTYPE html>")}
      <html lang="ja">
        <head>
          {/* Google tag (gtag.js) */}
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          ></script>
          <script defer src="/js/gtag.js" data-ga-id={GA_MEASUREMENT_ID}></script>

          <meta charset={"utf-8"} />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>{pageTitle}</title>
          <meta name="description" content={pageDescription} />
          <meta name="theme-color" content="#0D1117" />
          {pageUrl && <link rel="canonical" href={pageUrl} />}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&family=Zen+Maru+Gothic&display=swap"
          />

          <meta property="og:site_name" content={SITE_NAME} />
          <meta property="og:title" content={pageTitle} />
          <meta property="og:description" content={pageDescription} />
          {pageUrl && <meta property="og:url" content={pageUrl} />}
          <meta property="og:image" content={pageOgImage} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:alt" content="4okimi7uki Website" />
          <meta property="og:type" content="website" />
          <meta property="og:locale" content="ja_JP" />

          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={pageTitle} />
          <meta name="twitter:description" content={pageDescription} />
          <meta name="twitter:image" content={pageOgImage} />
          <meta name="twitter:image:alt" content="4okimi7uki Website" />

          <link rel="icon" href="/favicon.svg" />

          <link rel="stylesheet" href={`/style.css?v=${CSS_VERSION}`} />
        </head>
        <body className="bg-[#0D1117] text-[#9198a1] overflow-x-hidden">
          <div className="max-w-5xl mb-40 flex flex-col md:flex-row mx-4 mt-8 md:mt-20 lg:mt-32 lg:mx-auto">
            <aside className="md:w-50 md:shrink-0 -mx-4 md:mx-0 md:px-0">
              <div className="lg:sticky lg:top-20">
                <Logo />
                <Navigation currentPath={currentPath} />
              </div>
            </aside>
            <div class="flex-auto min-w-0 mt-6 md:mt-0 flex flex-col">
              <main class="flex flex-col relative">
                <div class="w-full md:w-10/12">{children}</div>
              </main>
              <Footer />
            </div>
          </div>
        </body>
      </html>
    </>
  );
};
