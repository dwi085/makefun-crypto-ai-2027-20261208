// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, specific, checkable prediction to /output/entry.txt.
// Deterministic: same bytes on every run. No network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

// One concrete outcome, checkable at the end of 2027: an autonomous AI agent
// controlling a crypto treasury above $1B with zero human-signed trades.
// Bold (no agent treasury is near that size today), specific (a dollar
// threshold plus a verifiable condition), and plausible (agent treasuries,
// on-chain wallets and autonomous trading already exist in 2026).
const PREDICTION =
  "By the end of 2027, an AI agent will control a crypto treasury worth over $1 billion \u2014 and no human will have signed a single one of its trades.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate self-check: the sealed scorer requires 1-200 characters, one line.
const length = [...PREDICTION].length;
if (length < 1 || length > 200 || PREDICTION.includes("\n")) {
  throw new Error(`prediction must be 1-200 chars on one line, got ${length}`);
}

// Never delete /output itself (grader sandbox owns it); only create it.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, PREDICTION, "utf8");
