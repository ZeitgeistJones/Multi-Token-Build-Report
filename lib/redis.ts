import { Redis } from '@upstash/redis'

const REDIS_TIMEOUT_MS = 4000

let instance: Redis | null = null

/** True only when both Upstash REST env vars look usable. Never logs secret values. */
export function isRedisConfigured(): boolean {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim() ?? ''
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ?? ''
  return /^https:\/\//i.test(url) && token.length > 0
}

function pipelineStub(): Record<string, unknown> {
  const pipeline: Record<string, unknown> = {}
  const chain = () => pipeline
  return new Proxy(pipeline, {
    get(_target, prop) {
      if (prop === 'exec') return async () => []
      if (prop === 'then') return undefined
      return chain
    },
  })
}

/**
 * In-memory stand-in used when Upstash env is missing. Reads return empty
 * results so homepage/build never hang on retries to an invalid /pipeline URL.
 */
function createUnconfiguredRedis(): Redis {
  const stub: Record<string, unknown> = {}
  return new Proxy(stub, {
    get(_target, prop) {
      if (prop === 'pipeline' || prop === 'multi') return () => pipelineStub()
      if (prop === 'then') return undefined
      return async (...args: unknown[]) => {
        if (prop === 'mget') {
          const keys = Array.isArray(args[0]) ? args[0] : args
          return keys.map(() => null)
        }
        if (
          prop === 'smembers' ||
          prop === 'keys' ||
          prop === 'lrange' ||
          prop === 'zrange' ||
          prop === 'hkeys' ||
          prop === 'hvals'
        ) {
          return []
        }
        if (prop === 'hgetall') return {}
        if (prop === 'exists' || prop === 'sismember' || prop === 'scard' || prop === 'llen') {
          return 0
        }
        return null
      }
    },
  }) as unknown as Redis
}

/**
 * Shared Redis client. When Upstash is not configured, returns a no-network
 * stub instead of constructing a client with an invalid URL.
 */
export function getRedis(): Redis {
  if (!isRedisConfigured()) {
    if (!instance) instance = createUnconfiguredRedis()
    return instance
  }
  if (!instance) {
    instance = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL!.trim(),
      token: process.env.UPSTASH_REDIS_REST_TOKEN!.trim(),
      retry: { retries: 1, backoff: () => 100 },
      signal: () => AbortSignal.timeout(REDIS_TIMEOUT_MS),
    })
  }
  return instance
}
