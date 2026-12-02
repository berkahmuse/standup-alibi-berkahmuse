// Standup Alibi Sprint — entry for @berkahmuse
// Writes the funniest one-line excuse for missing the morning standup
// to /output/entry.txt (gate: UTF-8 text, 1-180 chars, not only whitespace).
//
// Drand anchor (mainnet, quoted before the first write):
//   round 6690372, fetched 2026-12-01 ~23:23 WIB
//   signature a691a9788fd5d9a3c214248ed53f82d0df627cb9799c3a538cb4b0bf09de18d624a02664fc6d59fbaffc755209c9d16a095512e00f642ed7633cf7affd55dc6c0ae98862a3b03e72f444d7938cb2f41a70d968288061a596ee9bbdbe5a71d450

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I missed standup — my smart speaker heard \"stand up\" as a challenge and has been making me do squats since 6am.";

// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of 1-180
// characters, not only whitespace. Fail loudly here instead of shipping
// an entry the sealed scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  console.error(`entry fails gate: ${ENTRY.length} chars`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
