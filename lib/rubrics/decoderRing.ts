/** Scoring decoder ring — wired into autoscore prompts. */
export const ECOSYSTEM_DECODER_RING = `
Matrioshka decoder ring — score by repo type, not a token-burn standard:

Brain repo (metavert-io/matrioshka-brain):
- Misread: few commits on main = thin project; or score it like a meme-coin app.
- Fair: public history is squash-heavy. Score the live tree: crates/, web/, docs/, evals/, CI latency gate, paper-first safety, evidence hashes, Proof of Foresight, /api/v1.
- Stated rule: only report what it found and where the data came from. No price predictions.

Product repo (metavert-io/murmuration):
- Misread: it is not the brain, so it has no value; or it should gather CoinGecko itself.
- Fair: first full product on the brain read API. Score whether it stays a client, keeps evidence checkable, and ships a live public sky.

Token:
- $MATRIOSHKA is a community pump.fun token. Jon Radoff says he did not launch the coin. Own-copy mode has no token. Do not score burns, staking APY, or CV-style governance as the project's value.

Meta: this is an evidence-backed two-speed market brain plus the first app built on it. Applying CLAWD burn/lock rubrics will mis-score both repos.
`.trim()
