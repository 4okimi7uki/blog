import { Hono } from "hono";
import { renderToString } from "hono/jsx/dom/server";

import { Home } from "../features/home/Home";
import { withKVCache } from "../lib/kv-cache";
import { AppContext } from "../types";

const revalidate = 60;

const home = new Hono<AppContext>();

home.get("/", async (c) => {
  const client = c.get("client");
  const { html, hit } = await withKVCache(c.env.BLOG_CACHE, "home", revalidate, async () => {
    const posts = await client.getPosts();
    const contents = posts.contents;
    return renderToString(<Home posts={contents} />);
  });

  c.set("cacheHit", hit);
  return c.html(html ?? "");
});

export { home };
