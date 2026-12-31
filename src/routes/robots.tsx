import { Hono } from "hono";

import { SITE_URL } from "../config/site";
import { AppContext } from "../types";

const robots = new Hono<AppContext>();

robots.get("/", (c) =>
  c.text(
    `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
    200,
    {
      "Content-Type": "text/plain; charset=UTF-8",
    },
  ),
);

export { robots };
