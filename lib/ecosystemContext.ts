import { getRedis } from '@/lib/redis'
import { SCORING_CONTEXT_VERSION } from '@/lib/scoringContext'

const ECOSYSTEM_CONTEXT_KEY = 'multi-token-build-report:ecosystem-context'

export const DEFAULT_ECOSYSTEM_CONTEXT = `
Matrioshka Brain is an open-source two-speed AI brain for Solana markets, built by Jon Radoff (Metavert).
Track ONLY these two GitHub repos — do not score the rest of the metavert-io org:
- metavert-io/matrioshka-brain: System 1 (mb-engine, microseconds) + System 2 (mb-brain research, evidence, replay). MCP, paper trading, Proof of Foresight, public read API /api/v1. Live: https://matrioshka.metavert.io
- metavert-io/murmuration: first full product on that read API. Live 3D sky. https://murmuration.metavert.io

$MATRIOSHKA (Solana mint 9HPjA1uhgKdtGet6DRQaKX7LRNGRKpTEH7M9bcNEpump) is a community pump.fun token. Jon says he did not launch the coin. Own-copy mode has no token.

Tag definitions:
- brain: the core two-speed intelligence system — score Brain quality
- product: an app built on the brain read API — score Public leverage

Every repo also gets Evidence standards: honesty of claims, safety, transparency, architecture alignment, tests/CI.

Stated rule: it only reports what it found and where the data came from. No price predictions, no "this will pump", no calling anyone a scammer. Coordination is not ownership.

Do NOT apply CLAWD burn, supply-lock, CV, or "every consumer app burns the token" rubrics.
`.trim()

export { SCORING_CONTEXT_VERSION }

export async function getEcosystemContext(): Promise<string | null> {
  try {
    const r = getRedis()
    const value = await r.get<string>(ECOSYSTEM_CONTEXT_KEY)
    return value?.trim() || null
  } catch {
    return null
  }
}

export async function setEcosystemContext(text: string): Promise<void> {
  const r = getRedis()
  const trimmed = text.trim()
  if (trimmed) {
    await r.set(ECOSYSTEM_CONTEXT_KEY, trimmed)
  } else {
    await r.del(ECOSYSTEM_CONTEXT_KEY)
  }
}
