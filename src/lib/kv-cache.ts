import { env } from "node:process";

/**
 * Serve HTML from KV, or render it with `fetcher` and store it for `ttl` seconds.
 * When `fetcher` returns null (e.g. the content does not exist), nothing is cached.
 */
export const withKVCache = async (
  kv: KVNamespace,
  key: string,
  ttl: number,
  fetcher: () => Promise<string | null>,
): Promise<{ html: string | null; hit: boolean }> => {
  if (env.ENVIRONMENT === "production") {
    const cached = await kv.get(key);
    if (cached) return { html: cached, hit: true }; // hit
  }

  // miss
  const fresh = await fetcher();
  if (fresh !== null) {
    await kv.put(key, fresh, { expirationTtl: ttl > 0 ? ttl : undefined });
  }
  return { html: fresh, hit: false };
};
