import { Hono } from "hono";
import { renderToString } from "hono/jsx/dom/server";

import { PostDetail } from "../features/posts/PostDetail";
import { PostList } from "../features/posts/PostList";
import { withKVCache } from "../lib/kv-cache";
import { POST_ID_PATTERN } from "../lib/microcms";
import { AppContext } from "../types";

const revalidate = 60;

const posts = new Hono<AppContext>();

posts.get("/", async (c) => {
  const client = c.get("client");
  const { html, hit } = await withKVCache(c.env.BLOG_CACHE, `post`, revalidate, async () => {
    const posts = await client.getPosts();
    const contents = posts.contents;
    return renderToString(<PostList posts={contents} />);
  });

  c.set("cacheHit", hit);
  return c.html(html ?? "");
});

// Slugs that do not match the pattern fall through to the 404 handler
posts.get(`/:slug{${POST_ID_PATTERN}}`, async (c) => {
  const slug = c.req.param("slug");
  const client = c.get("client");

  const { html, hit } = await withKVCache(
    c.env.BLOG_CACHE,
    `post:${slug}`,
    revalidate,
    async () => {
      const post = await client.getPost(slug);
      if (!post) return null;
      const { prevPost, nextPost } = await client.getPrevNextPost(post.publishedAt);
      return renderToString(<PostDetail post={post} prevPost={prevPost} nextPost={nextPost} />);
    },
  );

  if (html === null) return c.notFound();
  c.set("cacheHit", hit);
  return c.html(html);
});

export { posts };
