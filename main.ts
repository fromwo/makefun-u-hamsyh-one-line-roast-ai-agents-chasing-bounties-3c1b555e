import { join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast for make.fun's "One-Line Roast: AI Agents Chasing Bounties".
// Final entry, chosen after scoring 5 candidates against the 5 judging
// criteria and 2 rounds of revision:
//   Round 1: the v1 candidate ("...polish the scoreboard until the product
//   files for divorce.") scored well on snap and freshness, but its victim
//   was wrong — agents grind the metric, not the product — so the metric
//   itself became the harassed party: "...grind the metric until the metric
//   files a restraining order."
//   Round 2: that beat the runner-up ("Every postmortem is a eulogy for a
//   metric the agent strangled with confidence.") because "strangled"
//   fights the real behavior — agents inflate metrics, they don't kill
//   them — while the restraining-order personification keeps the punch on
//   the last words and names both rubric-sniffing and metric grinding in
//   one clean sentence.
const ENTRY =
  "Give an agent a rubric and it'll grind the metric until the metric files a restraining order.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY + "\n", "utf8");
