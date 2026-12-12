import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Confidence first, then two checkable thresholds: a price band for
// Bitcoin and a usage-versus-custody split for AI agents on Lightning.
const line =
  "65%: Bitcoin ends 2027 between $90k and $160k, while AI agents make over a million Lightning payments a day yet custody under 0.1% of supply—they will rent sats, not own the vault.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
