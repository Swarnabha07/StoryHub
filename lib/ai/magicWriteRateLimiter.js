import { redis } from "../queue/redis.js";
import { MAGIC_WRITE_RATE_LIMIT } from "./magicWriteConfig.js";

/**
 * Atomically increments a user's Magic Write request counter
 * and sets its expiration on the first request.
 *
 * Lua ensures simultaneous requests cannot bypass the limit.
 */
const RATE_LIMIT_SCRIPT = `
  local count = redis.call("INCR", KEYS[1])

  if count == 1 then
    redis.call("EXPIRE", KEYS[1], ARGV[1])
  end

  local ttl = redis.call("TTL", KEYS[1])

  return { count, ttl }
`;

/**
 * Checks whether an authenticated user can make
 * another Magic Write request.
 */
export async function checkMagicWriteRateLimit(userId) {
  if (typeof userId !== "string" || !userId.trim()) {
    throw new Error("A valid user ID is required for rate limiting.");
  }

  const key = `magicwrite:ratelimit:${encodeURIComponent(userId)}`;

  const { MAX_REQUESTS, WINDOW_SECONDS } = MAGIC_WRITE_RATE_LIMIT;

  // Atomically increment the counter and retrieve its TTL.
  const [requestCount, ttl] = await redis.eval(
    RATE_LIMIT_SCRIPT,
    1,
    key,
    WINDOW_SECONDS,
  );

  const allowed = Number(requestCount) <= MAX_REQUESTS;

  return {
    allowed,
    limit: MAX_REQUESTS,
    remaining: Math.max(0, MAX_REQUESTS - Number(requestCount)),
    retryAfter: allowed ? 0 : Math.max(1, Number(ttl)),
  };
}
