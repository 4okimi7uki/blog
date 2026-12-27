import { Hono } from "hono";

import { SITE_URL } from "../config/site";
import { isValidPostId } from "../lib/microcms";
import { AppContext } from "../types";

const STATIC_PATHS = ["/", "/posts"];

const escapeXml = (s: string) => s.replace(/[<>&'"]/g, (ch) => `&#${ch.charCodeAt(0)};`);

const urlEntry = (path: string, lastmod?: string) =>
  `  <url>\n    <loc>${escapeXml(`${SITE_URL}${path}`)}</loc>\n${
    lastmod ? `    <lastmod>${escapeXml(lastmod)}</lastmod>\n` : ""
  }  </url>`;

const sitemap = new Hono<AppContext>();

sitemap.get("/", async (c) => {
  const posts = await c.get("client").getSitemapPosts();

  const entries = [
    ...STATIC_PATHS.map((path) => urlEntry(path)),
    // IDs the detail route would reject must not be advertised
    ...posts
      .filter((post) => isValidPostId(post.id))
      .map((post) => urlEntry(`/posts/${post.id}`, post.updatedAt)),
  ];

  return c.body(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>
`,
    200,
    { "Content-Type": "application/xml; charset=UTF-8" },
  );
});

export { sitemap };
