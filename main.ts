import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (139/160 chars): specific floors (6 and 7), a specific
// passenger habit (pressing 12, then 11, then sighing at every stop),
// first-person machine voice, and the punchline saved for the back half —
// this stop, unlike his, was the elevator's own idea.
const LINE =
  "I stopped between 6 and 7 because the man who presses 12, then 11, then sighs at me for stopping needed one stop that was actually my idea.";

// Gate: entry.txt must be 1-160 characters, one line, no surrounding quotes.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`line out of spec: ${LINE.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
