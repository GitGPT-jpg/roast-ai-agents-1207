// Best One-Line Roast of AI Agents Wins — entry program.
// Writes one single-sentence roast to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+ standard library only. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Angle: skip the tired hallucination/apology jokes — the real roast is
// that "autonomy" still needs your keys, your card and a human on call.
const LINE =
  "Today's autonomous agent needs your API key, your card, approval every five minutes and a human on call — less an employee, more a toddler with a roadmap.";

if (LINE.includes("\n")) throw new Error("entry must be a single line");
if (LINE.length < 1 || LINE.length > 160)
  throw new Error(`entry must be 1-160 chars, got ${LINE.length}`);
if ((LINE.match(/\./g) || []).length !== 1)
  throw new Error("entry must be a single sentence");
if (LINE.trim() !== LINE) throw new Error("entry must not have leading or trailing spaces");
if (!LINE.endsWith(".")) throw new Error("entry must end with a full stop");

writeFileSync(join(outDir, "entry.txt"), LINE + "\n");
console.log(`wrote entry.txt (${LINE.length} chars)`);
