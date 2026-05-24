// =============================================================================
// Redis Client — ioredis singleton with reconnection logic
// =============================================================================
// Used by BullMQ queues, caching layers, and rate limiters.
// The client implements an exponential-backoff reconnect strategy so transient
// network issues don't crash the process.
// =============================================================================

import Redis, { type RedisOptions } from "ioredis";

/**
 * Build Redis connection options from environment variables.
 * Supports both a single REDIS_URL (e.g. `redis://user:pass@host:6379`) and
 * granular REDIS_HOST / REDIS_PORT / REDIS_PASSWORD variables.
 */
function buildRedisOptions(): RedisOptions {
  const baseOptions: RedisOptions = {
    maxRetriesPerRequest: null, // required by BullMQ
    enableReadyCheck: true,
    // Exponential backoff: attempt reconnection with increasing delay,
    // capped at 10 seconds between retries.
    retryStrategy(times: number) {
      const delay = Math.min(times * 200, 10_000);
      console.warn(
        `[Redis] Reconnecting — attempt ${times}, next retry in ${delay}ms`
      );
      return delay;
    },
    // Reconnect automatically on socket close
    reconnectOnError(err: Error) {
      const targetErrors = ["READONLY", "ECONNRESET", "ECONNREFUSED"];
      return targetErrors.some((e) => err.message.includes(e));
    },
  };

  // If a full URL is provided, let ioredis parse it.
  if (process.env.REDIS_URL) {
    return {
      ...baseOptions,
      // ioredis accepts the URL as the first constructor arg; we merge
      // options in the factory below.
    };
  }

  return {
    ...baseOptions,
    host: process.env.REDIS_HOST ?? "127.0.0.1",
    port: Number(process.env.REDIS_PORT ?? 6379),
    password: process.env.REDIS_PASSWORD || undefined,
    db: Number(process.env.REDIS_DB ?? 0),
    tls: process.env.REDIS_TLS === "true" ? {} : undefined,
  };
}

// ---------------------------------------------------------------------------
// Singleton — prevent connection leaks during Next.js hot-reload
// ---------------------------------------------------------------------------
const globalForRedis = globalThis as unknown as {
  redis: Redis | undefined;
};

function createRedisClient(): Redis {
  const options = buildRedisOptions();
  const client = process.env.REDIS_URL
    ? new Redis(process.env.REDIS_URL, options)
    : new Redis(options);

  client.on("connect", () => console.log("[Redis] Connected"));
  client.on("ready", () => console.log("[Redis] Ready"));
  client.on("error", (err) => console.error("[Redis] Error:", err.message));
  client.on("close", () => console.warn("[Redis] Connection closed"));

  return client;
}

/**
 * The singleton Redis client.
 * Re-used across hot-reloads in dev; fresh in production.
 */
export const redis: Redis =
  globalForRedis.redis ?? createRedisClient();

if (process.env.NODE_ENV !== "production") {
  globalForRedis.redis = redis;
}

/**
 * Create a *new* Redis connection (useful for BullMQ workers which each need
 * their own connection).
 */
export function createRedisConnection(): Redis {
  return createRedisClient();
}

export default redis;
