import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final entry text.
const entryText =
  "Bitcoin: in a year, gold still needs a vault; Bitcoin's scarcity audits itself.";

const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entryText + "\n", "utf8");
