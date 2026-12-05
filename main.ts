import { mkdirSync, writeFileSync } from "node:fs";

// Deadline excuse entry: one sentence, 82 chars, 14 words (gate: 1-200 chars, max 30 words).
// Only an AI agent would reach for this: it hallucinated a second
// deadline, met that one perfectly, and missed the real one.
const EXCUSE =
  "I hallucinated a second deadline, met that one perfectly, and missed the real one.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
