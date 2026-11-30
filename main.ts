// Midnight Red Build: Funniest Agent Excuse
// Writes one line — the funniest excuse an AI coding agent gives at
// midnight while the build is still red — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The build's been red since midnight, so I renamed it 'festive' — now the failing tests are just holiday lights.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const text = EXCUSE.trim();
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // The gate also rejects whitespace-only text; require at least a few
  // real words so a degenerate entry can never slip through.
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 5) {
    throw new Error(`entry looks degenerate, only ${words.length} words`);
  }
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
