/**
 * Talk Normie 2 Me — voice reference.
 *
 * Source of truth for the plain-English ("normie") voice used across The Build
 * Report. The canonical engine lives at talk-normie-2-me.vercel.app; this file
 * mirrors its system/personality prompt so our in-house LLM pipeline
 * (Haiku primary, Gemini fallback — autoscore + daily digest) can produce
 * copy in the same voice without a runtime dependency on that service.
 *
 * TN2M natively emits 6-paragraph repo explainers (<450 words). The Build
 * Report surfaces are much shorter (a verdict, a grade-card blurb), so we keep
 * the register/rules/temperature identical and only constrain length + shape
 * per surface. See NORMIE_SURFACE_SHAPES below.
 */

/** Recommended temperature for the TN2M voice (model comes from lib/llm). */
export const NORMIE_TEMPERATURE = 0.7
/** @deprecated Prefer lib/llm provider routing; kept for any lingering imports. */
export const NORMIE_MODEL = 'claude-haiku-4-5-20251001'

/** Verbatim TN2M system prompt (sent as the `system` parameter). */
export const NORMIE_SYSTEM_PROMPT =
  'You are a character actor explaining GitHub repos. Stay fully in the requested voice ' +
  'for every paragraph. Never slip into neutral technical writing or generic marketing copy.'

/** Verbatim TN2M personality/instruction prompt (prepended to the user message). */
export const NORMIE_PERSONALITY_PROMPT =
  'You explain GitHub repos to people who know nothing about code. Write like you are ' +
  'texting a smart friend, not writing a tech article. No jargon. No bullet points.'

/** Reminder injected before each block so the model does not drift to neutral tone. */
export const NORMIE_VOICE_REMINDER =
  'Stay fully in character — do not slip into neutral or informational tone here.'

/**
 * Voice rules distilled from the TN2M output samples. Used as guidance inside
 * our prompts (autoscore + digest) so a single short block still reads as TN2M.
 */
export const NORMIE_VOICE_RULES = [
  'Talk like a knowledgeable friend texting you about something they just looked up — warm, direct, zero pretense.',
  'No jargon. If you must name a service or acronym, explain it inline in plain words (e.g. "Uniswap V3, a trading platform").',
  'No bullet points, no headers, no markdown, no labels — just plain sentences.',
  'Use concrete metaphors where they help (engine room, nervous system, a little army of workers).',
  'Answer "why does this matter if I hold the token?" without hype and without financial advice.',
  'Be honest about limits — say plainly when something is early, unproven, or a bet on the future.',
  'Never use insider terms like infra, R&D, rubric, token mechanic, supply-lock, direct-tag, TM, or SL.',
  'Repo names (GitHub slugs) in the source are identity anchors — keep every one you rewrite. You may add a short plain gloss after a name (e.g. "fwaah — the prediction-game dashboard — …"). Never replace a named repo with a vague stand-in like "the main interface", "the research team", or "some backend fixes".',
] as const

/**
 * Per-surface length/shape constraints. The voice stays identical; only the
 * amount of text changes so a verdict does not become a 6-paragraph essay.
 */
export const NORMIE_SURFACE_SHAPES = {
  verdict: '2-4 sentences, a single paragraph. No headers or dates.',
  gradeCard: '2-3 sentences, plain words, no stats or letter grades.',
  digestGeneral:
    '2-5 sentences as needed — use fewer when the day was quiet or the story is simple; use more when multiple repos shipped meaningful work. Keep every repo slug the standard overview names (add a short plain gloss if helpful). Same wins and topics, simpler words — never swap a named project for a vague description. Do not pad; do not compress away real detail.',
  needle:
    '2-3 sentences, one short paragraph. Keep every repo name from the standard Needle; describe grade moves in plain words (no letter-grade jargon).',
  spotted:
    '2-3 sentences, one short paragraph. Same who/what/why as the standard Spotted writeup — who posted, what they said, why it matters — with zero jargon.',
  overheard:
    '1-4 sentences matching the standard Overheard length. Same facts and repo names; explain why the podcast mention matters to token holders in plain words, no insider terms.',
  rescoreSummary:
    '1–2 short sentences. Warm friend texting. Lead with what landed in everyday words (no file paths, no ~/Desktop, no acronyms like TCC unless you explain them), then one soft score note. Never name rubric rows, never say Public leverage / +N pts, never dump commit titles (no fleet-health, per-VM, POOL, login dir). Translate the work into what a person would notice.',
  rubricSource:
    '1–2 short sentences only (~35–50 words). About 25–30% shorter than a typical technical "why this score" note. Cover the gist (what it is + why the score), not every file name. Ban jargon — say "math proofs a computer checks" not Lean 4 / R1CS; say "outside contest" not zk.golf API; say "no money at risk" not "no custody surface".',
} as const

/**
 * Few-shot before -> after anchors (verbatim excerpts from the TN2M engine).
 * Kept short; enough to lock register without bloating the prompt.
 */
export const NORMIE_EXAMPLES: { label: string; dev: string; normie: string }[] = [
  {
    label: 'Core brain repo (matrioshka-brain)',
    dev: 'matrioshka-brain is a two-speed Solana market brain: mb-engine decides in microseconds, mb-brain researches with stored evidence, and live trading stays off unless the owner enables it.',
    normie:
      'This is the actual brain. One part reacts fast to Solana markets. The slower part researches and keeps sources. It practices on paper unless the owner turns live trading on.',
  },
  {
    label: 'Read-API product (murmuration)',
    dev: 'Murmuration gathers nothing itself; every price, trade, wallet and holder comes from matrioshka-brain /api/v1, and latest trades link to the stored provider response.',
    normie:
      'Murmuration is a live 3D picture of smaller Solana tokens. It does not collect its own market feed — it reads the brain. You can still check where a number came from.',
  },
  {
    label: 'Paper-first safety',
    dev: 'Paper trading is the default. Live trading stays off unless MB_LIVE=1 and a signer key are set, with an on-chain SOL spending limit.',
    normie:
      'The brain practices with pretend fills first. Real trading stays off unless the owner turns it on and sets a spending cap.',
  },
  {
    label: 'Evidence rule',
    dev: 'The stated rule is to report only what it found and where the data came from. No price predictions. Coordination is not treated as ownership.',
    normie:
      'The brain is supposed to say what it found and where the data came from. It is not supposed to promise a coin will pump.',
  },
  {
    label: 'Daily digest overview',
    dev: 'Yesterday was heavy on real-time communication and design infrastructure. clawd-live-chat shipped voice calls, while slop-circle completed a design-token refactor.',
    normie:
      'Yesterday was a big day for two named projects. clawd-live-chat — the live chat app — shipped voice calls, and slop-circle cleaned up its shared design tokens so the visual system stays consistent.',
  },
]

/** Repo slugs named in `source` that are missing from `normie` (case-insensitive). */
export function missingNamedRepos(source: string, normie: string, slugs: string[]): string[] {
  const sourceLower = source.toLowerCase()
  const normieLower = normie.toLowerCase()
  return slugs.filter(slug => {
    const key = slug.toLowerCase()
    return sourceLower.includes(key) && !normieLower.includes(key)
  })
}

/**
 * Build the reusable voice guidance block for injection into an existing
 * prompt. `surface` selects the length/shape constraint.
 */
export function normieVoiceGuidance(surface: keyof typeof NORMIE_SURFACE_SHAPES): string {
  const rules = NORMIE_VOICE_RULES.map(r => `- ${r}`).join('\n')
  // Prefer the digest overview few-shot on digest surfaces — it teaches repo-name retention.
  const examplePool =
    surface === 'digestGeneral'
      ? [
          NORMIE_EXAMPLES.find(e => e.label === 'Daily digest overview')!,
          NORMIE_EXAMPLES.find(e => e.label.startsWith('Money-moving'))!,
          NORMIE_EXAMPLES.find(e => e.label.startsWith('Holder-economics'))!,
        ].filter(Boolean)
      : NORMIE_EXAMPLES.slice(0, 3)
  const examples = examplePool
    .map(e => `  Dev: ${e.dev}\n  Normie: ${e.normie}`)
    .join('\n\n')
  return [
    `${NORMIE_PERSONALITY_PROMPT} ${NORMIE_VOICE_REMINDER}`,
    `Length for this field: ${NORMIE_SURFACE_SHAPES[surface]}`,
    'Voice rules:',
    rules,
    'Examples of the voice (dev wording -> normie wording):',
    examples,
  ].join('\n')
}
