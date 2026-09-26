import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const shouldUseRedis = Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
const redis = shouldUseRedis ? new Redis({ url: process.env.UPSTASH_REDIS_REST_URL!, token: process.env.UPSTASH_REDIS_REST_TOKEN! }) : null;

export async function rateLimit({ key, limit, windowMs }: { key: string; limit: number; windowMs: number }) {
  if (!redis) {
    return {
      success: true,
      limit,
      remaining: limit,
      reset: Date.now() + windowMs,
      pending: Promise.resolve(undefined),
    };
  }

  const ratelimit = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(limit, `${Math.ceil(windowMs / 1000)} s`),
    analytics: false,
  });

  return ratelimit.limit(key);
}
