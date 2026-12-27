// src/lib/microcms.ts

import { createClient, MicroCMSImage } from "microcms-js-sdk";

export type Post = {
  id: string;
  title: string;
  content: string;
  publishedAt: string;
  eyecatch?: MicroCMSImage;
};

export type PostSummary = Pick<Post, "id" | "title" | "publishedAt">;

export type PostList = {
  contents: Post[];
  totalCount: number;
  offset: number;
  limit: number;
};

// Content IDs are alphanumerics, "-" and "_". Anything else is rejected before it reaches the
// SDK, which concatenates the ID into the request path without encoding it.
export const POST_ID_PATTERN = "[\\w-]+";
const POST_ID_REGEX = new RegExp(`^${POST_ID_PATTERN}$`);
export const isValidPostId = (id: string) => POST_ID_REGEX.test(id);

// The SDK throws a plain Error for 4xx responses, e.g. "fetch API response status: 404"
const isNotFoundError = (e: unknown) =>
  e instanceof Error && e.message.startsWith("fetch API response status: 404");

export const getMicroCMSClient = (env: Env) => {
  const client = createClient({
    serviceDomain: env.MICROCMS_SERVICE_DOMAIN,
    apiKey: env.MICROCMS_API_KEY,
  });

  return {
    // TODO: paginate once there are more than 100 posts
    getPosts: () =>
      client.getList<PostSummary>({
        endpoint: "blogs",
        queries: { fields: "id,title,publishedAt", orders: "-publishedAt", limit: 100 },
      }),
    getPost: async (id: string) => {
      try {
        return await client.getListDetail<Post>({ endpoint: "blogs", contentId: id });
      } catch (e) {
        if (isNotFoundError(e)) return null;
        throw e;
      }
    },
    getSitemapPosts: () =>
      client.getAllContents<Pick<Post, "id">>({
        endpoint: "blogs",
        queries: { fields: "id,updatedAt" },
      }),
    getPrevNextPost: async (publishedAt: string) => {
      const [_prev, _next] = await Promise.all([
        client.getList<Post>({
          endpoint: "blogs",
          queries: {
            filters: `publishedAt[less_than]${publishedAt}`,
            limit: 1,
            orders: "-publishedAt",
          },
        }),
        client.getList<Post>({
          endpoint: "blogs",
          queries: {
            filters: `publishedAt[greater_than]${publishedAt}`,
            limit: 1,
            orders: "publishedAt",
          },
        }),
      ]);

      const toAdjacentPost = (list: typeof _prev) => {
        const item = list.contents[0];
        return item ? { id: item.id, title: item.title } : null;
      };

      return {
        prevPost: toAdjacentPost(_prev),
        nextPost: toAdjacentPost(_next),
      };
    },
  };
};
