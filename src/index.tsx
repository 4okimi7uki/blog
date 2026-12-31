import { Hono } from "hono";
import { basicAuth } from "hono/basic-auth";
import { HTTPException } from "hono/http-exception";

import { NotFound } from "./features/error/NotFound";
import { ServerError } from "./features/error/ServerError";
import { getMicroCMSClient } from "./lib/microcms";
import { appSecureHeaders } from "./lib/secure-headers";
import { about } from "./routes/about";
import { home } from "./routes/home";
import { misc } from "./routes/misc";
import { posts } from "./routes/posts";
import { robots } from "./routes/robots";
import { sitemap } from "./routes/sitemap";
import { AppContext } from "./types";

const app = new Hono<AppContext>();

app.use("*", appSecureHeaders);

app.use("*", async (c, next) => {
  const isPreview = new URL(c.req.url).hostname.endsWith(".workers.dev");
  if (!isPreview) return next();

  const auth = basicAuth({
    username: c.env.BASIC_AUTH_USERNAME,
    password: c.env.BASIC_AUTH_PASSWORD,
  });
  return auth(c, next);
});

app.use("*", async (c, next) => {
  c.set("client", getMicroCMSClient(c.env));
  await next();
  const cacheHit = c.get("cacheHit");
  if (cacheHit !== undefined) {
    c.header("X-Cache", cacheHit ? "HIT" : "MISS");
  }
});

app.route("/", home);
app.route("/about", about);
app.route("/posts", posts);
app.route("/misc", misc);
app.route("/robots.txt", robots);
app.route("/sitemap.xml", sitemap);

app.notFound((c) => c.html(<NotFound />, 404));

app.onError((err, c) => {
  // e.g. the 401 thrown by basicAuth
  if (err instanceof HTTPException) return err.getResponse();
  console.error(err);
  return c.html(<ServerError />, 500);
});

export default app;
